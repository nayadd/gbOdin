# Memory bus done

The user wrote code/bus.odin, and all 8 tests pass (cpu + bus). They used a nice idiom: unmatched ranges and short ROM fall through to a single `return 0xFF`, and an empty `case` swallows ROM writes. That shows they understand that Odin's switch doesn't fall through. Ready for fetch-decode-execute. The design question from the end of Lesson 2 (where the Bus lives relative to the CPU) is still open; start Lesson 3 by asking it.

Lesson 3 settled the design question: Cpu holds `bus: ^Bus`, and a GameBoy struct will own everything later. Ask whether the user agrees with this choice once they've built it.
