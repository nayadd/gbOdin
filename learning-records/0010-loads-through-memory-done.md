# Loads between A and memory work

The user wrote LD r16,n16 for all pairs, `r16mem_addr`, LD [r16mem],A and LD A,[r16mem], EA/FA and the four LDH loads. All 48 tests pass in their own folder and 189 opcodes work.

**Evidence:** this was the hardest lesson so far. They mixed up register and program operands (`get_r16` for `n16`, and again for `a16`), address and value (tried to store the address in a register), and read and write; midway they said they were confused. What unlocked it was the Ruby form `mem[addr] = a` / `a = mem[addr]`. After that they wrote the 0A group line, EA and FA as correct one-liners, and E0, F0 and E2 were right first time.

**Implications:** lead with the Ruby-like assignment before tables or bit patterns, and give one small step at a time. Address versus value comes back with the stack (SP is an address, PUSH/POP move values), so start Lesson 10 from `mem[sp]`. Quiz "register or program?" again.
