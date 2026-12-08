# The 80-BF ALU block is complete

The user wrote AND, XOR, OR, ADC and SBC. All 31 tests pass in their own folder and 140 opcodes work.

**Evidence:** AND, XOR and OR were right first time, done as a batch without being asked. In ADC, half-carry with the carry was right first time after being told which sums to change; the only slips were a u16/u8 type mismatch and a missing case in step. In SBC the flags first ignored the carry, and were fixed after specific hints, including the u16 comparison.

**Implications:** widening and half-carry for addition are solid; half-carry for subtraction still needs one unaided success (DEC is a good check). They now save and run the lesson's test file themselves. Ready for conditional jumps, which use the flags and the "PC already points at the next instruction" rule.
