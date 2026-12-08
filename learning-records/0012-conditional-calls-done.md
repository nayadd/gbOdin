# Conditional calls, returns and RST work

The user wrote RET cc, CALL cc and RST. All 58 tests pass in their own folder and 215 opcodes work.

**Evidence:** RET cc was right first time, with PC and `pop16` used correctly, the two things that went wrong in plain RET. In CALL cc they first put `fetch16` inside the `if`, then patched the false branch with `pc += 2`, then moved the fetch above the `if` when shown why. They turned the RST mask into hex (`0x38`) themselves, given its bits, and the RST case was correct.

**Implications:** PC versus SP looks much steadier. "Operand bytes are always fetched" needed a reminder despite JP cc, so bring it back later. Next is the ALU with n8, which reuses the existing alu_ procs and should be quick.
