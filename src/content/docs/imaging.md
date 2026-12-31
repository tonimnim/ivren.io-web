# Imaging

Ivren follows an imaging study from order to safekeeping, and can receive and forward the images through a separate gateway.

## Follow the workflow

The **Imaging** screen tracks five stages:

| Stage | Means |
| --- | --- |
| Ordered | An imaging order was accepted. |
| Worklisted | The step reached a modality's worklist. |
| Performed | The modality reported the procedure. |
| Stored | The archive answered the store request. |
| Committed | The archive confirmed safekeeping. |

**Needs attention** lists the breaks: ordered but never on a worklist, performed but never stored, stored but never committed.

A dash means not observed, never zero. The screen shows no images, patient identifiers or accession numbers.

## The gateway

The imaging gateway receives DICOM over TLS and forwards it to your reading archive. It runs as its own service, and images never pass through a route.

- With durable recovery on, it keeps each image encrypted on its own disk until the archive has it.
- When its disk is full it refuses new images, so the modality keeps them and sends again.
- On the Imaging screen you can pause it, and hold, release or retry a job.

## Fetch earlier studies

The gateway can find a patient's earlier studies and bring them to the reading archive before the new one is read. An order route can ask for each order's patient, or an owner or administrator can press **Fetch priors**.

## Check a node

```shell
ivren dicom echo -h
ivren dicom worklist -h
```

Both speak DICOM over TLS to an approved test node.
