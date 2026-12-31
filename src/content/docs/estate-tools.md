# Understanding your estate

Once an [import](/docs/importing-your-estate) is in, these screens answer what you have and what a change would touch. None of them needs a licence to read an estate, and none shows message content.

## Interfaces

**Interfaces** lists each one: what it receives and sends, over which transport, which fields it carries and how sensitive they are. Open one to see what feeds it and what breaks if it changes.

## A written specification

Press **Specification** for the whole estate, or **Interface spec** for one interface. Save it as a web page or print it to PDF. Each fact is marked as declared, inferred or observed.

```shell
ivren spec -estate estate.json -o specification.html
```

## Several hospitals

**Fleet** puts each hospital's estate side by side without merging them. Ask which sites a change would reach: give a field such as `OBR-4` and the system it comes from, and each site lists the interfaces that read it and everything downstream.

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

## What the wire really carries

An export says what is configured. A network capture says what is sent. `ivren wire` reads a capture file and lists each listener with its message types, versions, volumes and peers.

```shell
ivren wire census -capture traffic.pcap
ivren wire reconcile -capture traffic.pcap -estate estate.json
```

`reconcile` lists endpoints the traffic shows and the configuration does not, and the reverse. The output holds no message content. Captures must be in the classic pcap format. Convert a pcapng file, which many tools save by default, with `editcap -F pcap`.
