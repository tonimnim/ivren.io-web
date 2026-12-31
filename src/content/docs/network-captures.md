# Network captures

An export says what is configured. A network capture says what was sent. `ivren wire` reads a capture on your computer and prints what it carried: listeners, message types, versions, volumes and peers. The output holds no message content.

Captures must be in the classic pcap format, which `tcpdump` writes. Convert a pcapng file first:

```shell
editcap -F pcap traffic.pcapng traffic.pcap
```

## List what was sent

```shell
ivren wire census -capture traffic.pcap
```

It lists every MLLP listener and every DICOM node. Device readings are split by bed, with the make and model where the device states them. It also names each interface's local codes and patient identifier systems.

Add `-o observed.json` to keep the result as an estate, which `ivren posture -estate observed.json` can check for unencrypted connections.

## Compare it with your estate

```shell
ivren wire reconcile -capture traffic.pcap -estate estate.json
```

This lists connections the traffic shows and the configuration does not, and the reverse. A connection missing from one capture may only have been quiet, so treat it as a reason to look.

## Compare it with an Epic interface specification

```shell
ivren wire isd -capture traffic.pcap -isd isd.csv
```

The CSV needs these columns:

```text
interface,endpoint,kind,identifier,system,name,mdc_code
```

`kind` is `flowsheet_row`, `mrn_system` or `episode_type`. Each row comes back as matched, sent but not in the specification, in the specification but not seen, or not checkable. The file can be up to 4 MiB.

## See how much device data is kept

```shell
ivren wire rates -capture traffic.pcap -isd isd.csv
```

This compares how often a device sends a reading with how often the record system receives it, by bed. Without a specification, give the two sides yourself with `-ehr` and `-mdc`.

## Name Oracle Health codes

`ivren wire resolve` asks Oracle Health what the site codes in a capture mean. This one uses the network: it needs an approved target and a credential, and only the code values leave. Answers are kept in a file, so a code is asked once. Run `ivren help wire` for its options.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Done, and the two sides agree |
| 1 | They disagree. The findings say where |
| 2 | It could not finish |
| 4 | The file is pcapng. Convert it first |
