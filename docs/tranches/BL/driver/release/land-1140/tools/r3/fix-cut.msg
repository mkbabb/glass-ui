fix(slider): where the screen's edge cuts a slider, the room on that side is less than none, so its readout stays on the screen

A readout wider than its slider stands centred on it, held between the slider's two ends let
out by the room beside each (--slider-room-start, --slider-room-end). Each room was floored at
0, so where the screen's edge cuts the slider itself (a card that peeks past the edge of a row
that scrolls across, or past a page that clips its overflow) the readout stopped no further in
than the slider's cut end, and ran off the screen by the cut part: 28 px of a 90 px slider at
either edge, 30 px of a 100 px slider in a row that scrolls, at 390 and at 1440. A readout
narrower than the slider rode its thumb off the screen at the cut end the same way. The room
on a cut side is now negative, so a readout of either width stops at the screen's edge. The
row's part on the screen holds the readout, so the clamp's floor never passes its ceiling.
