fn main() {
	for n in 1..=10000 {
		print!("DING");
		if n % 2 == 0 { print!(" - DONG");
			if n % 4 == 0 { print!(" - CLANG");
			}
		}
		println!("");
	}
}
