# Conditional jumps work, and real loops run

The user wrote JR e8, `check_cond`, JR cc and JP cc. All 36 tests pass in their own folder and 149 opcodes work, including a countdown and a multiply loop.

**Evidence:** JP cc was right first time with only a comparison table against JR cc. They derived the `& 3` mask for cc themselves. Slips: the JR offset was first zero-extended instead of sign-extended, and JR cc first called `fetch8` twice (stored the offset, then fetched again when jumping). Both were fixed after one hint.

**Implications:** the fetch-then-decide pattern has carried over once, so CALL cc and RET cc can be specified briefly. Revisit "every fetch moves PC" and sign extension later (LDH, ADD SP,e8, LD HL,SP+e8). Subtraction half-carry still needs one unaided success: use DEC in Lesson 8.
