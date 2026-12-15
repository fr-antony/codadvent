	use std::{fs};

	fn main() {
	    let contents = fs::read_to_string("measures")
	        .expect("Should have been able to read the file");

	   	let mut danger: i32 = 0;
	    let mut dormant: i32 = 0;
	    let mut ouverture: i32 = 0;
	    let mut reveil: i32 = 0;
	    let mut stable: i32 = 0;

	    for line in contents.lines() {
	        let seq: Vec<i32> = line
	            .split_whitespace()
	            .filter_map(|x| x.parse().ok())
	            .collect();

	        let delta = seq.iter().max().unwrap() - seq.iter().min().unwrap();

			if seq[0] == seq[1] && seq[1] == seq[2] {
				if seq[0] <= 0 {
					dormant += 1;
				} else {
					stable += 1;
				}
			} else if seq[0] > 0 && seq[2] <= seq[0] - 6 {
				danger += 1;
			} else if seq[0] < seq[1] && seq[1] < seq[2] {
				if delta <= 10 {
					reveil += 1;
				} else {
					ouverture += 1;
				}
			} else {
				stable += 1;
			}
	    }
	    println!("Danger: {}", danger);
	    println!("Dormant: {}", dormant);
	    println!("Ouverture: {}", ouverture);
	    println!("Reveil: {}", reveil);
	    println!("Stable: {}", stable);
	}
