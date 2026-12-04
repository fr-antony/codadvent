fn main() {
	let mut m = 0;

	for n in 1..=10000 {
		if n > m { print!("DING");
			if n % 2 == 0 { print!(" - DONG");
				if n % 4 == 0 { print!(" - CLANG");
				}
			}
		}
		println!("");

		m = n;
	}
}
