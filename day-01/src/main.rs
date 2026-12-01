use std::fs;

fn main() {
	let content = fs::read_to_string("message").expect("Should have been able to read the file");
	let content_nospace = content.replace(" ", "");
	let number = content_nospace.len()/8-1;

	for i in 0..=number {
		let content_nospace_first = &content_nospace[0+(8*i)..8+(8*i)];
		let content_nospace_first_decimal = isize::from_str_radix(content_nospace_first, 2).unwrap();
		let content_nospace_first_decimal_ascii = content_nospace_first_decimal as u8 as char;
		print!("{content_nospace_first_decimal_ascii}");
	}

	println!("");
}
