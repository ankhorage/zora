---
'@ankhorage/zora': minor
---

`projectStructure` can switch a union without a discriminator between owner-declared forms. The new
`choices` presentation hint (`StructurePresentationChoice`) gives each form a label, a valid
`initialValue` and the presentation used while it is active. Selecting one replaces the whole union
value through the Structure `set` mutation. Projections without `choices` are unchanged.
