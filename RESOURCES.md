# Game Boy Emulation Resources

## Knowledge
- [Pan Docs (gbdev.io)](https://gbdev.io/pandocs/)
  The community-maintained hardware reference. Use for: the memory map, registers, PPU, timers, interrupts, MBCs and the cartridge header.
- [Game Boy opcode table (gbdev.io)](https://gbdev.io/gb-opcodes/optables/)
  Every SM83 opcode with its length, cycle count and flag effects. Use for: implementing and checking instructions.
- [RGBDS gbz80(7): CPU instruction reference](https://rgbds.gbdev.io/docs/gbz80.7)
  Exact semantics of each instruction, including flags. Use for: edge cases like DAA and the half-carry flag.
- [Blargg's test ROMs (gb-test-roms)](https://github.com/retrio/gb-test-roms)
  `cpu_instrs` and others. Use for: automated CPU correctness checks (they print results over the serial port).
- [Gameboy Doctor](https://github.com/robert/gameboy-doctor)
  Compares your CPU's state log line by line against a known-good log. Use for: finding the first instruction that goes wrong.
- [Odin overview](https://odin-lang.org/docs/overview/) and the [`vendor:raylib` package](https://pkg.odin-lang.org/vendor/raylib/)
  Use for: language features (bit_field, #partial switch, fixed arrays) and the window, pixels and input.

## Wisdom (Communities)
- [r/EmuDev](https://www.reddit.com/r/EmuDev/)
  Active emulator-dev subreddit. Use for: "why does my Tetris hang" questions and code review.
- [gbdev Discord / community](https://gbdev.io/chat)
  Home of the Pan Docs maintainers. Use for: deep hardware questions.
- [Odin Discord](https://discord.com/invite/sVBPHEv)
  Use for: idiomatic Odin questions.

## Gaps
- No good Odin-specific Game Boy emulator write-up found yet. That's part of the portfolio value.
