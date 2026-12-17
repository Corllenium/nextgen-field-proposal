# Fumigation measurements

[Open the interactive proposal](https://corllenium.github.io/nextgen-field-proposal/)

A Vue 3 field measurement example by Gabriel Alvin Aquino, prepared independently for Nextgen Pest Solutions. The example uses fictional dimensions. The public site has no connection to customer records, FieldRoutes or an AI service.

## Try it

Change the house peak from 16 to 18 feet. The total changes from 19,600 to 20,800 cubic feet. Add a section to see how missing measurements block the total. Reset restores the sample. Nothing is saved after reload.

For each non-overlapping rectangular section under a simple gable, multiply length and width by the mean of the two heights. Sum before rounding. The form accepts positive decimal feet up to 10,000 with at most three decimal places. These input limits are for the demo. Complex roof shapes need a separate review. The example covers geometry only.

## Develop

Use Node.js 24 and npm. Run `npm ci`, `npm test`, then `npm run dev`. Run `npm run build` and `npm run preview` to check the static build. Pages serves the generated `docs/` directory on main. Commit that directory with source changes.

## Scope

### Inspect the 3D model

Drag to orbit the schematic or select Floor plan and Elevation. Blocks share a front edge and appear side by side in input order. This view illustrates the section dimensions. It does not reconstruct the building’s actual placement, openings or roof shape.

### Review a 3DScanner plan

Use Try sample plan or open a JSON plan exported by [3DScanner](https://github.com/vincentlauriat/3DScanner). The demo reads the [FloorPlan and House fields](https://github.com/vincentlauriat/3DScanner/blob/main/RoomScanner/Domain/FloorPlan.swift) locally. The synthetic example in src/sample-plan.json contains a minimal metric outline. No hardware capture was tested.

The importer accepts four-corner rectangles with optional repeated closing point. Adjacent normalized dot products and relative opposite-side differences must be within 0.02. These are demo filters, not field accuracy tolerances. The longer span defaults to length. Interior dimensions require correction against external measurements. Confirm the exterior and both roof heights before including a draft. Irregular shapes, overlaps, wall thickness, multistory alignment and scale require human review.

The pilot describes future work on offline storage, review, sync, and optional scanning. The source links on the page distinguish personal work from third-party references. No production integrations or scan uploads are enabled.
