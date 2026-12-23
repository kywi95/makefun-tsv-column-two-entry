import os

rows = open("/input/tsv-sort.in").read().splitlines()
rows.sort(key=lambda r: (int(r.split("\t")[1]), r))
os.makedirs("/output", exist_ok=True)
with open("/output/tsv-sort.out", "w") as f:
    for row in rows:
        f.write(row + "\n")






