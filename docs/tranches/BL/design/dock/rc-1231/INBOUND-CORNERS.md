# The new dock's branch still draws square panels (2026-12-31 08:47, from the orchestrator)

Filmed on the new dock's page of the growing (`design/dock/grow-1231/film-0843/new-dock.png`): the Menu's panel, its field and its items are square there, where release/11.5.0 draws them round since 326358655. The owner's words this morning: "the expanded area is not properly rounded off".

The prerelease must not go out with square panels. Before the tag, read one opened Menu, one DropdownMenu and one field on release/12.0.0-dock beside release/11.5.0, light and dark. If they are square, bring the warm rows (the patches in `design/warm-1230/warm/rows/`, landed as 326358655) onto this branch, or merge release/11.5.0 if that is the smaller step, and say in the CHANGELOG which corners it draws.
