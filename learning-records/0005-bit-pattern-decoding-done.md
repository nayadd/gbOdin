# Decoding by bit patterns

The user wrote get_r8/set_r8, HALT, the 40-7F block and the LD r8,n8 family; all 18 tests pass and 76 opcodes work. They extracted the dest and source fields correctly without help.

**Evidence:** they asked what get_r8/set_r8 are for, and were unsure about [HL] because get_hl returns a u16 (address vs the byte stored there). The cycle counts took several tries: they missed that writing to [HL] costs time, then tested `source == 6` in the 00 ddd 110 family, where those bits are fixed. The final fix was given to them outright.

**Implications:** re-test two ideas in Lesson 5: address vs value for [HL], and that a bit field only has meaning within its own family. ALU ops (10 ooo sss) are a good check, since the middle bits there are an operation and not a destination.
