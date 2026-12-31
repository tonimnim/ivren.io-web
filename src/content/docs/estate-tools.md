# Understanding your estate

Once an [import](/docs/importing-your-estate) is in, these screens answer what you have and what a change would touch. None of them needs a licence to read an estate, and none shows message content.

## Interfaces

**Interfaces** lists each one: what it receives and sends, over which transport, which fields it carries and how sensitive they are. Open one to see what feeds it and what breaks if it changes.

Search by name, address, message type or field path. Four filters narrow the list: **Touch identifiers**, **Disabled**, **Carried a credential** and **Carry free text**.

## A written specification

Press **Specification** for the whole estate, or **Interface spec** for one interface. Save it as a web page or print it to PDF. Each fact is marked as declared, inferred or observed.

```shell
ivren spec -estate estate.json -o specification.html
```

Add `-interface ID` for one interface, and `-title` and `-organisation` for the front page. It never replaces an existing file. With nothing imported, **Specification** covers the routes this installation runs.

## Several hospitals

**Fleet** puts each hospital's estate side by side without merging them. Press **Add site**, name the hospital, and choose its export files or an `estate.json` made by `ivren import`. Adding the same name again replaces that site. You can add up to 50.

**Systems the sites share** lists the outside systems more than one hospital connects to.

Ask which sites a change would reach: give a field such as `OBR-4` and the system it comes from, and each site lists the interfaces that read it and everything downstream.

To limit what a person sees on Fleet to one hospital, give their account a group such as `site:north-general`. It limits that screen only.

## Are the codes still current?

**Terminology** checks the LOINC, SNOMED CT, RxNorm and ICD-10-CM codes in your maps and live traffic against the releases you load.

| Result | Meaning |
| --- | --- |
| Current | Valid in the newest release loaded |
| Discouraged | Still there, but not recommended |
| Replaced | Retired, and the release names its successor |
| Retired | Retired, with no replacement |
| Not in the release | The code is not one of that release's |
| Not determined | You have not loaded a release that can say |

Ivren ships no code content, because the licences do not allow it. Press **Load a release** and choose the files as you downloaded them. Only each code, its status and its replacement are kept.

You can record which release a receiving system uses, so its codes are judged against that one.

## What the network really carries

An export says what is configured. `ivren wire` reads a network capture and says what was sent, then compares the two. See [Network captures](/docs/network-captures).
