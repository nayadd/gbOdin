# INC and DEC work, 8-bit and 16-bit

The user wrote `alu_inc`, `alu_dec`, `get_r16`, `set_r16` and their cases. All 42 tests pass in their own folder and 173 opcodes work.

**Evidence:** `alu_dec` and its case were right first time, so subtraction half-carry now has its unaided success. The r16 index, helpers and both cases were also right first time. Slips in INC: half-carry checked the old value for the new value's digit, and the case used `source` (always 4 here) instead of `dest`, which took two hints. In the warm-up they said hex 10 minus 1 is 9, and they first suggested `& 3` for a hex digit.

**Implications:** repeating a pattern is solid; reading a new bit pattern to find which field holds the register needs more practice, so ask for that before coding. Keep mixing in small hex arithmetic. `get_r16`/`set_r16` can be reused for LD r16,n16 and ADD HL,r16.
