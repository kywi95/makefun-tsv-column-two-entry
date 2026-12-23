import os
r=open("/input/tsv-sort.in").read().splitlines()
r.sort(key=lambda x:(int(x.split("\t")[1]),x))
os.makedirs("/output",exist_ok=True)
open("/output/tsv-sort.out","w").write("".join(x+"\n"for x in r))





