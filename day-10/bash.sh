grep -w DANGER surveillance.log | cut -d' ' -f2 | sort | uniq -c | sort -nr
