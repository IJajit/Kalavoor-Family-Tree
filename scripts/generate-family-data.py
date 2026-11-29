import json
import pathlib
import re
import openpyxl

wb = openpyxl.load_workbook("updated Family Tree.xlsx", data_only=True)
ws = wb["Family Tree"]

def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "member"

def clean_ws(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()

def parse_cell(raw: str):
    text = clean_ws(raw.replace("\n", " "))
    text = text.replace("9h/o Ra0", "(H/o Ra)")
    parens = re.findall(r"\(([^)]+)\)", text)
    name = clean_ws(re.sub(r"\([^)]*\)", "", text))
    ordinal_match = re.search(r"(\d+(?:st|nd|rd|th)\s+(?:Daughter|Son))$", name, re.I)
    if ordinal_match:
        parens.append(ordinal_match.group(1))
        name = clean_ws(name[:ordinal_match.start()])
    return name, parens, text

BRANCH_META = [
    {"col": 1, "id": "nanikutty-amma", "title": "Nanikutty Amma", "subtitle": "Grand Ma Sister · Neelaganda Nivas", "stamp": "NEELAGANDA NIVAS", "accent": "#c97b63"},
    {"col": 2, "id": "janaki-amma", "title": "Janaki Amma", "subtitle": "1st Daughter", "stamp": "1ST DAUGHTER", "accent": "#6d8b9c"},
    {"col": 3, "id": "saraswathi-amma", "title": "Saraswathi Amma", "subtitle": "2nd Daughter", "stamp": "2ND DAUGHTER", "accent": "#8d9b72"},
    {"col": 4, "id": "leela-amma", "title": "Leela Amma", "subtitle": "3rd Daughter", "stamp": "3RD DAUGHTER", "accent": "#b08968"},
    {"col": 5, "id": "n-ramachandran-nair", "title": "N Ramachandran Nair", "subtitle": "4th Son", "stamp": "4TH SON", "accent": "#7b6d8d"},
    {"col": 6, "id": "radhakrishna-pillai", "title": "Radhakrishna Pillai", "subtitle": "5th Son", "stamp": "5TH SON", "accent": "#a4716a"},
]

roots = [
    {
        "id": "rama-kurup",
        "name": "Rama Kurup",
        "title": "Appupan",
        "relationship": "Appupan",
        "generation": 1,
        "spouseId": "meenakshi-amma",
        "spouseName": "Meenakshi Amma (Ammuma)",
        "branchId": "root",
        "branchName": "Kalavoor (Alleppey)",
        "childrenIds": [],
        "note": "Appupan · Root of the Kalavoor Family Tree",
    },
    {
        "id": "meenakshi-amma",
        "name": "Meenakshi Amma",
        "title": "Ammuma",
        "relationship": "Ammuma",
        "generation": 1,
        "spouseId": "rama-kurup",
        "spouseName": "Rama Kurup (Appupan)",
        "branchId": "root",
        "branchName": "Kalavoor (Alleppey)",
        "childrenIds": [],
        "note": "Ammuma · Root of the Kalavoor Family Tree",
    },
]

all_members = list(roots)
branches_out = []

# Alias hints for nicknames/chittappan initials in Excel
NICKNAME_ALIASES = {
    "c": "aravindaksha",      # R&C -> Radhamani & Chittappan (Aravindaksha Menon)
    "a": "rathish",           # A&R -> Ani (Rathish) & Renjitha
    "m": "rathish",           # M&V -> Muralli (Rathish Panicker) & VijiyaLakshmi
    "kup": "balakrishna",     # J&Kup -> Jayashree & Balakrishna Kurup
}

for meta in BRANCH_META:
    col = meta["col"]
    branch_id = meta["id"]
    branch_members = []
    used_ids = set()

    def make_id(name_str: str) -> str:
        base = f"{branch_id}-{slugify(name_str)}"
        uid = base
        idx = 2
        while uid in used_ids:
            uid = f"{base}-{idx}"
            idx += 1
        used_ids.add(uid)
        return uid

    head_raw = ws.cell(4, col).value
    head_name, head_parens, head_full = parse_cell(str(head_raw))
    head_id = make_id(head_name)
    if col == 1:
        head_rel = "Sister of Meenakshi Amma (Ammuma) · Neelaganda Nivas"
    else:
        head_rel = f"{meta['subtitle']} of Rama Kurup & Meenakshi Amma"
        roots[0]["childrenIds"].append(head_id)
        roots[1]["childrenIds"].append(head_id)

    head = {
        "id": head_id,
        "name": head_name,
        "relationship": head_rel,
        "generation": 2,
        "branchId": branch_id,
        "branchName": meta["title"],
        "parentIds": [] if col == 1 else ["rama-kurup", "meenakshi-amma"],
        "childrenIds": [],
        "note": head_full,
    }
    branch_members.append(head)

    spouse_raw = ws.cell(5, col).value
    spouse_name, spouse_parens, spouse_full = parse_cell(str(spouse_raw))
    spouse_id = make_id(spouse_name)
    spouse_rel = f"Spouse of {head_name}"
    if any("W/o" in p for p in spouse_parens):
        spouse_rel = f"Wife of {head_name}"
    elif col in (1, 2, 3, 4):
        spouse_rel = f"Husband of {head_name}"
    if "Valiya Chittappan" in spouse_full:
        spouse_rel += " (Valiya Chittappan)"

    head["spouseId"] = spouse_id
    head["spouseName"] = spouse_name
    branch_spouse = {
        "id": spouse_id,
        "name": spouse_name,
        "relationship": spouse_rel,
        "generation": 2,
        "branchId": branch_id,
        "branchName": meta["title"],
        "spouseId": head_id,
        "spouseName": head_name,
        "parentIds": [],
        "childrenIds": [],
        "note": spouse_full,
    }
    branch_members.append(branch_spouse)

    last_couple = head
    last_added = branch_spouse

    def token_matches(cand_name: str, cand_note: str, hint: str) -> bool:
        h = hint.strip().lower()
        if not h:
            return False
        if cand_name.startswith(h) or any(w.startswith(h) for w in cand_name.split()):
            return True
        alias = NICKNAME_ALIASES.get(h)
        if alias and alias in cand_name:
            return True
        return False

    for r in range(7, 52):
        val = ws.cell(r, col).value
        if val is None:
            continue
        raw_str = str(val).strip()
        if not raw_str or "Family Members" in raw_str or "Generation" in raw_str:
            continue

        name, parens, full_text = parse_cell(raw_str)
        pid = make_id(name)
        paren_joined = " ".join(parens)

        is_wife = bool(re.search(r"\bW/o\b", paren_joined, re.I))
        is_husband = bool(re.search(r"\bH/o\b", paren_joined, re.I))
        is_implicit_spouse = (col == 2 and r == 19 and name == "Parvathy")

        if is_wife or is_husband or is_implicit_spouse:
            partner = last_added
            if partner.get("spouseId"):
                for cand in reversed(branch_members):
                    if not cand.get("spouseId"):
                        partner = cand
                        break
            gen = partner["generation"]
            role = "Wife" if (is_wife or is_implicit_spouse) else "Husband"
            rel = f"{role} of {partner['name']}"
            member = {
                "id": pid,
                "name": name,
                "relationship": rel,
                "generation": gen,
                "branchId": branch_id,
                "branchName": meta["title"],
                "spouseId": partner["id"],
                "spouseName": partner["name"],
                "parentIds": [],
                "childrenIds": [],
                "note": full_text,
            }
            partner["spouseId"] = pid
            partner["spouseName"] = name
            branch_members.append(member)
            last_couple = partner
            last_added = member
            continue

        is_son = bool(re.search(r"\b(?:S/o|S/O|Son of)\b", paren_joined, re.I))
        is_daughter = bool(re.search(r"\b(?:D/o|D/0|D/O|Daughter of)\b", paren_joined, re.I))

        parent_hint = ""
        m = re.search(r"(?:S/o|S/O|D/o|D/0|D/O|Son of)\s*(.*)$", paren_joined, re.I)
        if m:
            parent_hint = m.group(1).strip()

        matched_parent = None
        if parent_hint:
            head_tokens = [t.lower() for t in head_name.split() if len(t) > 2]
            if any(t in parent_hint.lower() for t in head_tokens) or ("nani" in parent_hint.lower() and col == 1) or ("janna" in parent_hint.lower() and col == 2) or ("nrc" in parent_hint.lower() and col == 5):
                matched_parent = head
            else:
                parts = re.split(r"[&+]", parent_hint)
                p1_hint = parts[0].strip().lower()
                p2_hint = parts[1].strip().lower() if len(parts) > 1 else ""
                for cand in reversed(branch_members):
                    cname = cand["name"].lower()
                    cnote = cand.get("note", "").lower()
                    sp_name = (cand.get("spouseName") or "").lower()
                    sp_note = ""
                    if cand.get("spouseId"):
                        for m_obj in branch_members:
                            if m_obj["id"] == cand["spouseId"]:
                                sp_note = m_obj.get("note", "").lower()
                                break
                    if p2_hint:
                        c_match = token_matches(cname, cnote, p1_hint)
                        s_match = token_matches(sp_name, sp_note, p2_hint)
                        c_match2 = token_matches(cname, cnote, p2_hint)
                        s_match2 = token_matches(sp_name, sp_note, p1_hint)
                        if (c_match and s_match) or (c_match2 and s_match2):
                            matched_parent = cand
                            break
                    else:
                        if token_matches(cname, cnote, p1_hint):
                            matched_parent = cand
                            break
        elif is_daughter or is_son:
            # e.g. 'Arsha (D/o)' directly after 'Rohit (S/o S&M)' -> belongs to last_couple (Sreekala & Manigadan Nair)
            matched_parent = last_couple

        if matched_parent is None:
            # Implicit child (no parens, like Athithi, Janica, Pranav, Prithvik) -> attach to last_couple
            matched_parent = last_couple

        gen = matched_parent["generation"] + 1
        parent_ids = [matched_parent["id"]]
        parent_names = [matched_parent["name"]]
        if matched_parent.get("spouseId"):
            parent_ids.append(matched_parent["spouseId"])
            parent_names.append(matched_parent["spouseName"])

        role = "Son" if is_son else ("Daughter" if is_daughter else "Child")
        rel = f"{role} of {' & '.join(parent_names)}"

        member = {
            "id": pid,
            "name": name,
            "relationship": rel,
            "generation": gen,
            "branchId": branch_id,
            "branchName": meta["title"],
            "parentIds": parent_ids,
            "childrenIds": [],
            "note": full_text,
        }
        matched_parent.setdefault("childrenIds", []).append(pid)
        if matched_parent.get("spouseId"):
            for m_obj in branch_members:
                if m_obj["id"] == matched_parent["spouseId"]:
                    m_obj.setdefault("childrenIds", []).append(pid)
                    break

        branch_members.append(member)
        last_added = member

    branches_out.append({
        "id": branch_id,
        "title": meta["title"],
        "subtitle": meta["subtitle"],
        "stamp": meta["stamp"],
        "accent": meta["accent"],
        "headId": head_id,
        "spouseId": spouse_id,
        "memberCount": len(branch_members),
    })
    all_members.extend(branch_members)

ts_content = f"""export interface FamilyMember {{
  id: string;
  name: string;
  title?: string;
  relationship: string;
  generation: number;
  branchId: string;
  branchName: string;
  spouseId?: string;
  spouseName?: string;
  parentIds?: string[];
  childrenIds?: string[];
  note?: string;
  photoUrl?: string;
}}

export interface FamilyBranch {{
  id: string;
  title: string;
  subtitle: string;
  stamp: string;
  accent: string;
  headId: string;
  spouseId: string;
  memberCount: number;
}}

export const FAMILY_TITLE = "Kalavoor Family Tree";

export const FAMILY_BRANCHES: FamilyBranch[] = {json.dumps(branches_out, indent=2)};

export const FAMILY_MEMBERS: FamilyMember[] = {json.dumps(all_members, indent=2)};
"""

pathlib.Path("src/data/familyData.ts").write_text(ts_content, encoding="utf-8")
print("Regenerated src/data/familyData.ts cleanly.")
for bid in ["nanikutty-amma", "janaki-amma"]:
    print("===", bid, "===")
    for m in all_members:
        if m["branchId"] == bid:
            print(f"G{m['generation']} | {m['name']:24s} | {m['relationship']}")
