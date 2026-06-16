import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard, Users, Briefcase, Package, ClipboardList, Network,
  ScrollText, Gauge, Target, TrendingUp, Building2, Sparkles, Wallet,
  Settings as SettingsIcon, Plus, Trash2, RotateCcw, IndianRupee, AlertTriangle,
  CalendarCheck, ClipboardCheck, UserCircle, LogOut, Lock, ShieldCheck,
  CheckCircle2, Clock3, Send, UserPlus, Shield, CalendarDays, Clock, LogIn,
  Plane, Home, Link2, Pencil, Check, X, Activity, Coffee, CalendarClock, UserCog,
  Award, Trophy, Medal, Eye, EyeOff, Search, Filter, AtSign, Crown,
  ListChecks, ListTodo, ArrowRightLeft, Flag, CircleDot, ChevronDown, ChevronRight, Info, Download, Printer, Menu, Palette, Upload, Copy,
} from "lucide-react";
import { Ban as Ban, Undo2 as Undo2 } from "lucide-react";
import { Bell as Bell } from "lucide-react";
import { Activity as Activity } from "lucide-react";
import { BookOpen as BookOpen } from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar as RBar, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine, Cell, Legend, PieChart, Pie, Area, AreaChart,
} from "recharts";

const LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAABLp0lEQVR42u2dd3xcxdX3f2fm7q56tYp7N27YGNt0kOTQIRDgWVHyJAQIJSQkoeQhEMJqSfKE8hIeSAKhhEBCKFo6DhAbkIQpBmyMARs33OWi3nal3b0z5/3j3rUFoVnNK3u++RAb413t3plz5pwzpwAGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBsM+AgGgQCBAQND9owB2//6LCLi/On+nogJMBP4mP4yZyTxyg+ErBJKIe/ZKJmZQdXW1KC0tBQBUV1ejtLRUE5E2T9ZgGATs6SHJzMTM8muUCr7s71hDh16S9tPvyOLadevYl5OD/AKfbG9t8ErFJOV/aiNfaopta00qLri5y9PVHJ8V/sez1zd+E+W2cmVr3pQpWUCbWWiD4TNkAQ888G8moqY9EH7hnu5q9uxLPKFHKw4PxyKHZaZnZmstIEV8U0t7eMnMmRPfJyJFRLjxxhtFMBjcZRFQzZ2lC2eOCB8Tbu/UQljC8tqkFSzCFysikqyYNTFLVsqOUkq+/fZa+aMzr695rLLSL8vLQ+pzH1ISkdqwru6cEaPy/mJJUgBLQJpFNxgAABoQQnV0dIq1q3ZefvDcsY8l5OYrhF8Skbriijuzfv5T/6/S0nynC4lwe2uk1uuz1tu29lgea6wUNM7yeCNxO37fiBEFfwGAyspKWV5ergDAGpkdGZWdttWbJS0QMRgaX+PRW4nwATELZEXFgcOLhwKAv6COviTOAI9HD7M8MhvQMMJvMHRHAGBkZKTiwINGTe0uN19EVVWVRUT2J59sLysYkvZQ3FbvtbeHfzBp0sjFn/+7J554he+ee351Ulqq7/qGuraLVnyy6cySkgO3JKwHq7Mr3gnl5bjSGiCxS76/3gABg5UnTiQ4GvtaHUccg6NabEBbzpc2GAyuvNtaw2psbPZ9jdkvichetmTNd4cMSXvAVrFzhw4tePbL/v5LL90VI6JnATy7ZUvjTVMmj/z45ZcXHUNEy5lZWKyFAAQBmohAwB4EIRkkCEQkvknggnb/Q+Y2wGD4nHwIAVK2+tITuLKyUhKRWrp07eHDRxQ++NFHK46fN++IGmb2PPLIy0OKi7OHjCgsQtyOk8fy8LsfrN9GRI3MbAFgIrpx+fJ1HQfPmrFg/vwPJwNos8ASeyT0BoOh/5wBEl8mjOT3+/mSS+71FBbkPN4Zjl88b94RNbW1tWlEFNmwYftlubkZNzQ3tXWkUaoFYn3aqYfx6tVbbyWi31ZWVkpm9hLRrbW1jVNmzRxxDxGdYzEAmGtCgyGpqapyTP9PPt78YyHkjpHj8v7OvMQDDIsBQFqKN7ujrfPtq67+s3/GjEJP6/aO+DU3Xjq1uCjvlcWLV3x02GHTnuMq58rw1lv/+tPzv3/Wyg2rdx5kmUdrMCQ/paXQAJCRnXpBpCNys5svoF23GkopIYg6n3nmf7c/+6zjYf/ffTdsb2kK/3Xc2BEXAHgOpY4lce21P2w/75zTnvGmWT83kTiDIclhZiIiXfPSkqFSUua7Sz9Y6GYM7jLdhWAWggQzk9ba0lp7AIAkRyyP2HXQh0JgZqauiHqaBI42CsBgSHJCoZAAgJQs34xwONr53e+e2kxEn00bFkA0ahMRsZv0E6+q+mA6My7etqU+lNAlfj80EfGyd1as7Yx05RkXwGBIevwAgMzcnPSUFO921/wX3ROFlNKt+YXZR2/dWr/B62GLyLI9Xk92tEvfN33muIfde/9df99//rd2QGOrsQAMhkFCJNKmw+HOIZ83/x0DQKbGOvWa1tb2G+vrWq8Hy7cjkVikqDjrZ64LwQl3AgAevedfWdu3Nw4xFoDBkOSsWFHBABCNxtcVF6ZnXnLJvR4iin82TgBfJNK1Zdq0cf9w/+ix7TtbG9as2fbfRPRIt9RiAsBTDp46Km7blrEADIYkJxgMamamBQuaVwkCX3LJ0bOZmSorK3fn1AtWJEhWVVVZ27dzOgA72hn/dW5u+q3u30jcGAgiQuGwnKOk5VlhFIDBMDiQwWCZbSv1amHhkMuIiP1+/66MWiKRzqCcsrIyu7gYUWYWv/jFa3eDkbpqxeb/JSJ2S4KZmaG0ujTcFnlwLygAo3MMhi+D5Bdn5VVUVGhmprotdTdLaZ25YMH7E4nIdk91dHZE54Pp7m6nPUKhctWws+Oc/Ly85oTwEZFavXrT+T6ftB594oFHBiwGIKWjeZgViJzqJ8PXbgcA7FZOJEopegE7JVzm2SfhSjODSSAvJ6fty9yAiooKOefo6Zs3b9z5mxnTx7wEYBoRRbmKLZpIz++2BnYpEZpy4PB/A/g3M3uIKPbii2+Mz8vNvbupufnEYDCoB0wBaJskEWkiSxkzYE+VAADYwimj7okScPcDCUUg6rUiMfTHMisCpMeSX7o4RKTcYN5tn67beMS2bfWLn36j6mgqow634EeGQrD9/l0anuBsGkVE8Xff/WD62NFj36jb2fy7aQeOXsTMcsAUAEnRrhULW2ufJQXIbMJvdGQzA0IStJYg0VPR3aVvpVYaJIQxApIMW9k+MKG5JRz5SjkiaFcJnNHU0HHP2WUnrDz1021XEdGTAOwveIk69dRL0mq3NF6Rkua9pn5nU3DagaPvSPQU6HcFkEg+eP/9xY8319ufCpFi2bBh7h+/idvkFZFITM+ZM3nSjIMn3E1gBtOe6k4GmLSm+DuLlv9w9arNtd5UQVprowKSZp2lc1Evrdbt21tWdJebL3IWXCVARPSjVSs2+fOGZP9665aGX4KwsKFh5wejhg5d1dzR4bWjYmpKqudIj9cq9VqerevWbTjp0ENnLEn0FAAwIHLIAHDaaadFANSY5e7BA2ReyYy7e95HgQCB2OElM586ovSgsHmig8T8+4r/lmj0SUQhAKFVq2pPz8tLOzEtLeuq1IzMOHm8oq21rdOy5PstDW3fnzpz7GJ3L32m1dhAHsRUWVlpfP89YNy4cWL9+vU6Go3meL2+Xj//SCSSU1lZ2VVQUED19fXGAkhCysvLNb6hg5aICQhBavLk4c8BeO4rDhHxRZbFQCoATjQiNHzjk5/nzJmjmVlxH4hrWlqaKi8vV91TQw2Dm0R2X2UlC78fiRJh7hb8ITjtvr7wetG44gbDPnBWlJd/Yczgaw9cY5IbDPsxRgEYDEYBGAwGowAMBsN+xT4XBGQGoSJAmLaSqlfUkTsoFSgtZIQAIPS5V/idhivVzlSj6mqgdFohY8VURjDIZHLm+mGNeNeMiOpq7F6jr37Wu3IgqquB0tJdRQ1sbjT2UwXADAqF/MJfUEcoLWQpQsoZVR7cvSGCX/cuoa9XKNUlsroaqF9ZyP5QSBul0CNhT1ibyhXYPnuGRAStdaJQguFce5k12tcUAAMUqkwIfI0r7N2HkRJOL7kx54SJy8ePGLpj2LARWZmRtsiEjDRRELWjRR4pMrzQHp9HMwlQOKqhtGCpPa3Ck1bfFovWZXvVum113LK2beym5z4auZnollagxv6cUpDVFSVUjRodDMIMVfhioe+eePKZFlZXXHFn1n/7Ty22ZXRSUVF6fleEJx5wwEhsra0d3dWlirOzshhO1RKUUtzS2ko5OZmbCobk7/hkxSbk5KWtrt3a0uxJSVn7r8cXNgb/cGnD5xNc3M8gQ6HdjTDNygxOBUCVlX7h9wNEIYVd04cJAf+Pig+cvGruyKLmmWkiZU56eueEVG+oMI2oIDNVgbxNztATcpuh8OeSrEg42bWknYHFCgBbmD5C4tDwCpw7e/nOlu/NrQ3b4oOW9vRlqzanvH/pYyM+ILovkshqZoZAyE/wh7SjkIzQu8LorpPfu2jRdVOKiwsOSU31zvV45KyUVN8In89X4PN6PjMldszYkV/43sNHFuz6/czZ4wEAo8cORSwW0xMmndf2k+vO3qqUXtnZGf2grq7l/Q/fXvMBEe1Et+IYZpahUGiPMu2MAtjL5n11RYmcd1ONnRg5XoSr0/8WXD1nWGHLsbneznlpKYum52Qgy0oNA9wMKAJUFMomsG0pFVewhVMFL5mgIYjdOkTBDHYPJ2ICKOa2S9QkCchKFVJIqyhfhovgwcFgH2YPt3D6Qds3t2Pu6+t3eN94/YOil4me3pRwI7jSL7FiKlO3+ev7geALR+Z3C/299z419Jgj55bl5GeelJ7hPdzn9Y73er9wqyloBQhnKDVA0F9S8LirflEk4gECXq9Xer3eHAA5AKYDKB8zphhTp45q/fY5TR93dkZfa6rrfOWq/3n4XSLqcpQToDVbFRUVOrgfrdOXnq4f/fmQD6eP2XFgrIs10Z7dCjCz7c3wWRt25P103Pnv/ZGrSiwqq7F7taECAYGKlUSUOOmXeJ4LXl86Mr/l3MLs+LeGZMRG+dJigI4CcRtKk9KKWIOdoaPsJSKbiLQj2K7zwJTYOez+L9FigwAW3dwM5785VgEzQ7Bg0iANElpaHknwSsD2oak5paPFTqnZVp/99CMv2v++97XXarvHJsrLQ6q3wkVEmpknMWM1JTzcPa4GBGkgIoDxRLSjL1KBKysrpd/v50SK6e9/eXfuKeedfEpxcc4ZaWm+eenpKTmfe4kNaGjNAiASQgBILNA3+Sif+9JMAIG1VgDAQpB2tYPA52632trCG1qbuxZsr90ZOvTIaVUJdyTRIuvL0mSNBTCQJ0kgIFARBFFQIwgELvneqGMnbzt/eMGPzh2e1TLF62NARRCPguMdQjEEAZYgYumcB06XIaKYK+a0a3vtjg0l/n93Re1nZyOy+992DTEmARCTFoCAZoFojLWIKg3qoLyMzow8H04ZV9R8yuTi7Porzzn86fdq0x8iemUxEFJ9pQiSCVfwdcLnXrToo5mTJgw/PzU19ezM7JRhnzndnQcqXEVmAQJCfJFQ96DIkVwnTkh8LsiIbjEHBrTMykofm5WVfumIUfmXNje2ftjc3PVozcL3nyCijd2sGOyPimCvK4BAAKJimp+oPKgQBP7yi5PmzDmg7fJRmcvOKsjpykI8Cjtm62jYy5JBEFKAYP2nu50Q8N40GvmMWviMwki8MwECBAEQoopZdghNohVDcsIFQwpTLh2ak3Xp2gcPf2XtltS7iKpfSCgCVARoMLsGn68mW/zGmuMnTRl6SVq693SfL2Hf2wqaACEFnE40cF8z4Jbt7p9PAJQGpCaCyMnLmpGTlzVjSOHRvzr5O83/XLps7X1EtKybRbBfBQz3pgIgrvQLKg+pIEK4/2r/7LmTtl87OmvLf+XkRUh32Yh3kK2hBZNXCFIglkkUvSEIMGmhJXEGVLSLORrV6Z6dYsJwceyYIenHbnp47uvv1xbfQvTci0CQudIvUT64rhGZmaqrsauBxKLqD48bM7boV8OGF5SI3d2rbK2VFEJK5xzecz+lf3UBCUA7FoIWGkLpzMz0zMxMXHb0MdMurq2tf3Ll8g23JBRBVVWVVVZWZhsF0F9mpN8vz34ypKg8pALnnz3m9EN2BkYWrPr+kOywUJEYoh2kBLQACUuA3IAdQQnhhImSRjoEiBRYRAEWJCCkZkB3kCKK0KiirmOKc8LHfHL/oQsWfFIcpPLQW44Z7ZeDwS3o1jzC/vf8ZQfNnD3qhiEFeWdJ6cq8FiwcZ95yTfEkpVsTWgEByMQfqIz0VCsjPe3svJysM3dsb7z/38+/f0tZWdnmRP7Cvu4WDHQqMFUFSqzyUEgxl6S89sejrv3xiSuWzZqw5Qd53loRb2MVZwFBkCBBCQ2uKRG0S7K1IAYgQJyIKbjXjQTJgIhFtJK6SU8evfP47x224fX37z3mjuMOP6OwvDykmCE5SbtzMjtz5IlInX9+IGfDhm23HlU6ZXFRcd5ZUkI7/r0lhCP1g6S54390VSYAFjNBa6iUNK+nqDjv8jPPPfL9T9fsuJKIEgFYC/twF9UBUwCBQEAwA2XBGvtv1337yNV/7Xq3bGLjzQXprTmxjojS8RyQgBS071heBEjFloi3xVWGt1HMGrPt5w9evu3d0K2n+MnpAsuVlf6kOjorK1kmJswuX772tDv+cM2SMWOG/iIt3efTWik3FiD3mTUiQAhIZgY07IzM1PxxE4v+0NjY8cYb1SsPJyKbmREIsDAKoIdUBUqsYDCoiVgsuvPo350+d13NpGE7DlQdLXY0DgZZUkvHlBYs96kHTGCQEFJrSdFwlz0it3b06ZM3Vr5//5F/O/6wK/PKy0OqqqokKW5jmNkqLyf1yx/dnfvp+h0Pzpgx4bncvIzxcK7wWAgpnXjevpdLQ0SAYAtaM6DtvLz0ww6eO37R2tW1NxGRCAZJu0FCEwPYo03l5gbccKH/gPOPPvr+CcMbjlaRMEfDrIWwug0nVEBSBfn68BkAkGAwyIpGWUvRzLNGqR/c+9NFR9ccfebFZWVPVzFDuDeXvBcEPzEzzn6zZsUxU6ePvj8nL30SnCwdcvaJ+DJTep9S1xDkfl+o1DRLTJg07NcNda1HLX79wx8S0XpmthIBUWMBfPWmJ66EpLIau/KGE8/58bFb3p4wfOvR8bY2W9kEIUj8p4+277KrSRuR0OyR8fYOe0zOzvGnHbL6ldduO/5aItKCwBwIiAEWfiGEYCJSa1dvu2bWnPFVOXnpk7SO2cyQ2G9LxlkyM2mt7fyCrLLSE+Ys/nDZp6e4LoFMjNk2CuBL/H1LgKkc6vXb5t106tzNjxVnbsmNtrEiWJay1H49FURAAcKyoh0pOsvbSGXTN9/84R8PD03KOy2TgkE9UHEBN9Cnv/3tazK3bGp4bMKkobelpnlIa62F8FpE+3O7CAJBQpCwtNYqPSOlYPK00fPXr995bSIXIjDAynpQuACVfr88+6agYg6kvPPnRQ8eMn7nuaqzVcdigoQkaQsbXlskbmX3SzQIAnFYVkwo28OwO+wDJ9v/9dzv5QH3PX9qeXl5aFVVoMQC+u/aI2HKPvnP+eNKTzjm8fz8zLmAsgGSjnWWTHf5e0sHuOUHJKRSmj0e4rFjC2/esqnuACK6mAgqka5tLAAAaztTZXkopObODWR99NdX/nXIpI3n2uEmO87Syd+DgtT7t/AnnB2GgIYEBJOGz1JtrfEDxm4+8Gp//cJHrrzkwLJgjY0VFf0Vo7GIyF7xwYZZx55cusgV/jggLcfnJyP8n4t3SCkIEKS1tkeMKrhg86adC35y3p1ZRKQrKysHbXDQ6puH5BTACPFy9BfnnDbs0hNemD9+eOusWJuOKyE83gGZQvWfJxYzsdvSw2mrzwxyZ+Tu+txOskfiOwgn+2Pgdj+BAYoBOsMTa42rYUWbRxx/WOz1h68/9hyaHvx3X8cE3BMrvnjxitNHjS9+NCMjJU3ruBJCevaKp81OCZe7gKzRrfIvYTFp7RYPAVoj8du9oaFICGEBOj5yVOG8wP9d+PLRpx95Unn5nNbBagn0anO5ZbQgsCQCX3vqtydcdkJd9fjhzbM627tsItvj1RqafVBC9YmQEzSIBcDkWmhO4Q+0h6GhwcomaBuk2eOxyZvCwptK0pdO0pfpkd5Mn+XNTLWcX32WL9MjvelCelMhfV4mS2piaM3MNoMVa/GZmRyJhKQ+231sAWAoEQcJj+yKeFRBel3OyTPq5j/325NPp2BQI7bDw72+HNAA4CEivaO27YyZMyc+lZGRkgYoJYRHOltB96Ey/pJPocFaQ8Gp1Xebuuwq5pHuCGSr+z9uwpEEIIXYdSxr9z1sraGZB/LyRHi0Vnb+kIzDTzhh+isLn16ZP1gtgV5ZAIoEPCSQ51WNhx12Zd6FZy1eOK64bky8hW3LsixiBkMAIgrqiytUFo6wEwNMUAATk5YUZil9FnySYGUIaEY0IlDf4ovZmmp9Htq0tdVStuJWpTxxQYI121IATJJS89JURnpqZ3rctsalWxiSk9ElkBoT0ACiMdgqrpVO1YAWAkJocrITRZ+k8mk34MQA4pAg2dUl9JC0Rlk6WTz1r8DRx8Nb/IGz1y23CrZHP0cCYvum9W2nDylMf1JaILdIRva9R9h9OrV2D3apAQjhlG3u+pmxqI143G6KRMItGemZm7bXNsDy0PbU9JR21lqAmRob28fk5+fLtAxPWjQaH5eSYmWnZ6R5Ex/YsQgIAGwnwKLEblemn1SAkBYAOyvLN+fI4ye+tLByyXHHDUJLoHcugIgT4qlYUeuZc/8Fr/1o4vD2MbEWZcPbaXlsH+y+9vVJO1tLQxMp7fXCIitVggvQ0CbirS2+tc1d3vfbwr63VJdn2WtvZ9Xd/K9ztgLlsW9ijB977O+zz5m5aOSUkXqMhaaSEXnxqRbo8MLscK6VFhOwbaiorW32sKWdRgF9t8l2v48UENE46cyUJnnExLYX3nw8+L+HlAeiQqDnAwK16Ghuil9aPDztDmmBtAYLp2qvvwxL1k4FDrm59wIAurq66jsjsY9a2yLvd3SEl9Zva1276tPI+ssvPzoM4GvX6cLTbsk85pQDCycdOH7skCEZ07yWODQjK3V2elrqpJRUr+X8FAnAth3PQYp+lh87Nd2aO+e4yS9de23lSQDaAwEWweDgUAK9aggiNEGLOOJIRZqHEetSWsqoiFMKLA23407fCIhTjKuUV1uEVAh4fGiszwh3ROj1Ta1p/1q2c8SCn9/26HrgP0ckMSe+l/9LPkzI7S77n7brZWf8d+Hxs7cePq4geuqQzK5vFWd2jJWWRswOQ8dJCbaEEzMg9HUOj9aCpewkO302xDFPsceX2s1i3tP3UkqQlG7vA3ZOSP4P5dMnS6W1RrfqoI6O8Prm5vCrTU0dL6xZs/PN8vIjmv5jIzqder4s22hXw4YvKdWVr7yydNqkCSOOSUmzTktNST0mIzPV1+21jH5MX9batoWwrK1b614fObKoxE2XHhTdinvXEcjV9l7YOgoCEQlLCTBpaNI9Mikdo9GpACRoaAgwoATZwkpNoXg0BVvbfUtq6woff2XpkGeCjz66/rObyC+rK+qofmUhr5ga4mAQ37gDLQOEgNNSHE7jUU3dK5BGVKbO/+lfjx+X23RBUWrs1LyCDomuTsTjpJggBITTYAg9++7/+SwEtN3JyJzEnuOeFyRz0fPrOQagWWsJ149GnyoADYZQyrlJADojXbGW5si/dmyvf/jG4GML588PRroHIgGI6upqlJaWaldY8E3WiZmpoqKCKioqEkqCSZDq/srnKqsmTDtowllDCnPPy85On7E7lqjdBLTE+vSl4tNxQHgaGtr+WlCQ/UP3mlUhyXOme6UAvjz+3gvjkTUYhLgUEIo1CWJvipSdnWnYVJ+5YNXWtD+d8ZtX5ycuaZkhqitKhNuhl/v6ge9qPZ5oSupy16XHzzxmetcPR+S1/yC/IJzBkXbEFSktpPRoCYYG9/IAYEhI1Qk7YwK8x74MsjKQfPfzGgCrRCyhtbUj3NDQ8tCWdTv/VHbinFXdBDdxAvdHww3q1pS0+yRcuXzpplOGFKVfNWx4Xol7vGhH/hO5Dn3qIcQBeDZ8uj0wbsKwmwZD2nCf3DP35XZkSCiKQ9qkvD6StvBizdaiV5d9mnPzOTf/6xXASdd+9cYSqxqJE7qm3/ytz7UedzsUh5howXIAV9x+0fF3Hjsz/erhhZkX5ec2eFSHVjEoIYUmJ/DJffZkkg2tFQvBGrBkV2csUrut/sGqqqV3Xnzx6eu6nfSJ8dT92f8gYW5rwMnQq6ioEEIIe+bs0c8DeP7tN1acPGbc0OuKh+Ye5cq8DYbVl5uXmT1EFB8zdmjwg6XrPiaip7v1VNh3LYC+8O8FM7QAWGvtEwJI84mNjXmr39uQXVH+q1ceBxjMEKGQn5KhmYazyXY3L73zqrNmHT1t582zihqOB3egKyaUBUgtujcn7Y0F8BLIykwaC0BrrdzrOdRubXx207qG644sm7wqcdpXVICTIRD2+TZfHy/ffN6w4bm/y83PGOPEK8BOk5C+cYe00iwkuKO9K/LGmyvmnHTyIatZJ+/NQFLk5Al2rsIU4srn9Yo2nSXeWjfijrHnfX9O+a8WPs7MVOn3SyLoZOmk45Q3h1QgAMHslz/7w1PLDr7ojROefX/YxdvaiupTMqXUiCtSAnpfyal3auYZgBJCyNbW8NaPPlp39oiRQ844smzyKma2AoGAICKVLFFwIlJExJWVTgHP9JmjHv3N7x6fvWVT3R3xuE0QEFrHFbhvsh+FFASAMzLTMg6dO/mRE0+409fNRTEWwBd+CE1QUtm+1HRrY1PWulc+zLvi4psXvEwE6Cf8kgZB+yzHIgiCCPrqM88bfcGJm/48bXT9KYh06ai2SZDc4w2QbBaA1koLQQQIqqtrfnz+/MU/veiik+uZWaACoEFw9dXdJF+yeM3xEyYPvyc7O20cYNvM0uqrBqZaa1sIYa1dtfVPk6aMvCJZ4wF7/WjSDIYnrnzpWdbyzQXPXvnXKYddfPOCl7mqxGIG0SBpqe1YBNBVgRLr9qcf3TT9krdOrVlR+KtWZAif1yKt9WDvLaeEkKKzU6kN63b8tKgo79yLLjq5vqqqyiIiTYPl3ptIuS3PrDmHTVrwxAOvHrpzZ8fTgGURsd37YIubfU6wAG2PHT/0x4vf+KSMiOxkzBTcKwpAMKAEQytin9DQlCur3h9620GXvHXGs6/+o7EqsGvAyKDrD1IWrLEdt4BF6VVv/O/TbxedtbU1P+JLtwSUUk5UcXB9La2VDUCGO2O1q1ZtPHbcxKF/TNTED8buuW7LM5uZ5aXXnNZQXJx5Vu2W1gAgLPf79mKBnPk0RARoCMsjaeLUEff/4hcPZPr9fiSbK7BXFIASAiIutZViozlehIVLx14675ev/Q8zi0AAoixYM6g7rgSD0ETQXFViXXhr1dMPLyoo21w/bLMnM0WSrZQYVO3lbFsIaTU3dqxatGD5tw4+eFLNkiVLPAnfejCvExEpp1clixGjcm5atnTt5dGorZ3Ypt1Li4YAIYTWsPNyM8Zf/MOTKlzXQySXAhj4oQ1grbTXZ4v28BD7tQ+HnHlq8F/3cVWJRQTel6btUlmNXRUosW64d8G7d72QUbquIXellS2lZlsNhnJbrbUNWFY4bL+1dFndYSd955DVVVVV1pw5c+L7yho5rhsxM1sHz5l0z4YNDWdEo3bcbYWmey9gkIBWo0YX/OTNN1dOB5BURUNW/6ZKf04gGFAM9qXE0NQ1Mvbax8PO8v/2hflL7p3tobKafWZTfd4lqAqUWGXBhRvC9tVlV5+2uHrCsG1Toh0xJSh5m+m713xWuMN+a+GTH59yxgWzWt0A2r44MCPhEniI6IV1q+vOGDYy+9nUVK+ltWYhRM+1tdAEDfh8Hu+E8cPuIqJ5A1u5+DUfL90XI4D6/0BigTiBPR6t26PF4vXlOeclhH/OpUv3SeHvrgQqK/3yL8/cXveHZyeesHlH0XpfqkfGmZPS2tHKueNvaGxfsXFT0wlnXDCrxa1yU/vyOhFRnJmtCQcUvrh1a+uZsZjSQrB2rj57KrQCbl2EKizKLnv/vbWnu4HIpFD+YmDibG6+hdBKixxZvaToqjN+8+pT+4PwJygvDymu9Mt7nntoy4PVad+ubcxvTfNpchNTk+jkV1pIIdvbY7Whf7x21vTpRR2J3oH7wzolLIFJkwrnL1+25meAlBCwe3toa60JAI8YXXDLiSde4UOSZHSJgfoxAsr2pWRY76wu+P1pv194B+9Hwr9rc5WHVFWgxAr+7bWVL3+Ye1ZDVyF7vNCcJNcCjrkrORzuii1btvbMy6/8zupkT2XtR0vAc8hhU/+8ft2O38JppNIr18cZoaZ1QUH2AbfefNV3iUhz1d63AvqvLThb7igvARtKeTJSrA8/zf33UddU/YqrSiy6dKmN/ZCyYI3NVSXWD2975dW3Pin8OYkMS5JWzsRQdrodDaz7i0SXNCFYAZBrV++4rKRk+ruJaP/+uE6uJWCNnzj019u2N70AwNLaVrufWU8UrFO9OGLEkOuuuOJOH0rRd/XyyaYAiGIgJmhNOtVHYtOOgm13vVxwPjOhorpm3xstsyfPpqxGcVWJdfqvF/zxzXV5T8gsn2XFoQRL6L0ySZsA1gqQ1saNdffPmj32b8y8T0X7e6IZKyoqNDPT44+9+oO21sgmISwBrXVPZTZhBeTmZ0z43nknnUdEvLetgP5TAExQJGBZcW6N59BbK3O/99cXXtiJkF/sS1d9Pd5c1TWaGeLql8dcsnlzzgaZwUIxa4H4gB8KbqG8bGroWPPrS2690g1Qqf18jRAMBjUAcfXV5U0rP9n8g1jUBoTgXkXxnZbYPG5i0Y8ACJTuXVnoPxeABMBKydR0uWxT1l3n3fLSa1xVYg2W1N7+31zQoZCf3n35n22vrhj+w47OXFiWzRp9WUL8TbBZCHC0K8YrPtp44SMLbw8j5GTLmVXalTpsHX74lOrt25r+AEAycw/3sAZIS0BxTm7G3MWLPylxcxDkvqcAtNDeFBYbazM333H3kTdwJSRKa4zwd6O8PKS4qsS68PYXXlu5Ied+mZoiFXhAn5FWQgNCbtnccM8x8w58k5ktKiezTp9FMbP835vvvrGxoX2DEELoHiUJCadtFaSWQmDkiMKf7G1XuJ8UAEFYXWyrXPpo04ifPb/6tnbAjy/qube/k3AF/v5G/vXbdmTvTPWBNAbMLNRCCmpt6dz+5NPLbmBmUVFRoc2q/IcVwABw333ByKqVG65kBvX8/pwApz8h5+Skn/x85cJRiZTkvfLdNj508EejCxqnx6JaUx8pBGZW3gwpV68ftmDyjxafwJX/JY3p/xXPq9Ipef73b0+85PiDN98bj7YosJQDUA6sAMhlS9dffPCc8Q9UVbFVVka2WZEv3deSiNT22qaXioflnti9KUpPfC8A1saNO68ZO7b49r1VLtxnWicxZ0eDICSotT1bv/pJ8Q1EjFDIbJ6vfHblIc2VfnnCDS/9dWN9+vsen1dq4l0TVPvHbNIKgKira11Zfs6P/8HMoqzMmP5fRSgUAhFh2fJ113d1xZQQgtyRU3v+9LUzcSYzI/W/XYtgrzz7PjQ72NWSUFaqEOvqsp/98V3PvKef8MvykDn9v+7hVa+oI4DUso05N9t2FiQ0mGU/pItx99/Sti3Nv1q37uUo+qOv+T4XsylXWmt58smHLNu+reV5AIJY9aiwS5AQRODs7PQZ1Qs/mOF0LRr4IiHRd9uKQFrCIzS1t2WolduG3EQEmMP/m1EWrLGZIc4MXPz0hnp8YvksySLeD4qTXNNfyMb69o9mzRn77P6Q59+XVgAz08oPt/6uqzPGEEQ9uhUkxwqzPFKMHFNwJgD4/X4atAoAABRpJdOl2No2ZP73f/vMcv0EZLnx/b8x1RUlAihXG3fk3sGUuqtzfd8fy06cr7a2/q7+2Af7uhUAQJx6xuylrS2RF53EAN3DPe5UGWZkpZ/iLrUatAqAWEBIG7FoKtZvzv8LA1S9osTMmN4zK0ARAb+rRGjjjpQmyyOl1n3cQkZDAyTb2sLb/v7PNx9jZiIyST97pKirq4mZadOGrX/UzLvGFfdgMQQAzspMmT5//rtjiYg5MLC54H32wxRp7fF6ZP3OtLWnBk98FexsaLNd9syT0tova5bXtNQ3p/+dvBaI+jgvQDiprC3Nkcduv/37YQAyMWTF8A0VtdsG7X+uf/LV1pb2lQBkz6o6iQColFSf54Bxw+cBACowOBUAQWtYPmxtznocuDSO6pKBTmnbN3zMcufXdzdn/qO9LU0JwbLPhnY7qyGjXTHesLHxYdenNWvUM2RNTdAOt3c9AgBC9DR3w3lZRlbavMQyDeSXsHor9s7Vn2YPSLY3pql3dhQ8DgAV1aUaqDHbZE99zFBIMYOIXl52/NTDP5w03DOLAOWM9+7lapET/Gtr71pSWjrlY8f8N8G/3gRSli1f90z+kOzfpqb5JKDdS5s9OFe1MzA9JdU6ZPbsSzxCiDicIfADogh6ZQEQM4gZzIJFKmh7h2f5z26fuooZ5BZSGHrkZJZIAvHOtoznIDwQHO+rJlIMAOH2yFNuVqY0D7unypQ0M4vTTjtyVTjc+R4Sc2336EqQwE79N6emp4z5XeAn45kZzANXDdY7F4CcAmfJpGGloi6a/iwhqF3z39BTN+DuQmYAH27Jfrm91ccW2bKPxjjKWNTmVStqF7gaxSjpXsoPERAJx19wnybvaU6AO4hE+3yWHDkmaw4AVFdXi0GhABiWk6gibBlpTcf2rSmvsLuBzd7olRugiYCf3Hnd+w3tno3Cl0asSffmobpBKuoId667IXjfR675bxRAbxR1KMTMwNbNjVVaaec6gHs0EZwBIC3TmgMApaWlGBwKgDSgpba8klojqvaWhYctJ3cDm+3RO1Nda78E5sRjEV8NvAJE3IteIQwBZzJRLGpXLV16X9yY/32gqMvLNQA8ff/85R3hyDY4bfb3uGGI2ykImRmZk7vHF5LfBWACKM7wAi2R9OVLlwYjmiFgov+9DwNU1BEAbGngZdACQvRyT7h31e2tna87ZqZ5xn2hqJlZ3v7IL8JdnfYHrjD3YO87XUKEEAdMmHCFTwjSGKCuML30NRggMNiH1rj3LWfnlpissj6gFKUaALa1WIva21IUoCT3eJcCAKxoV5w3rKtf7piZxv/vIwgA2lojSxwh3vN4bSKRyPLI4ltuOT+PGRio2QGi19+cJOkuLxrD4Q8AAPXG/+8TKoIMAO+8umRte6evCRLU0+b0RI7539nZueOpe59Z393vNPTSUnNNqdbm9g8ST7uHoqTT01O9OTlirBtfEEmvAJjBUkA2hZV+b/2kTwGgYsVUs7H64lghgJnp7pUIt8e921yXvYftaJ3jxFZ6zX3zgxG3+MesU19YaqWOpbajoXl1V2cUgJA9PLxZCIgDJozMBwC/35/sFgCBSTFJiTjE1up/H78RAILBoNlYfeRfAiEBgMmTsg6QEHt8z+zKv/trONy1qW9cP8Nn1wl48cWlW5Std7rKW/f0fbbtbJre3cBOYgXAAEvAYoS70hprNl3YJciYln1rX64gAIhiyFbA02PLXQjh3vrTOvNQ+9pSc0aB3333Tzo6wp2NAJzO4T1k+tSxA3o708tEIGYQIWx7twMMpQPmZOlT+7KCAaAl7YRqVwH0dIgjAUBLc3Ntd7/V0DcWgNZOmnZGZsZaV+H2QAM4L9m6bduEQaMAiMGARDSGJjciYhRAP5iX3vzRW9yDX/RmmYePGrPR9VuNldYP1G6p6/Fz1dqt+iarsMem3oBbABCAYHhIbTTL338cNHVsmJ08wD2O3HUPSC18qcYLOF1tDH3rCQCA5aXNPZYk138eNrRgQBuD9kEegEJ2ptpp9kD/4cv06Z4Wh7lFPyIWjbOVQjsAwO/3GwugHxg5unhbb98jNdUaRP0ASAPagtwVoDL03xkj0CMTIPFqS0TnzZtdP5Dm5f6GR0rurSi2t3VkfSYokNQKgAlgQixmm6yyJEdI0vn5+abn/6BwJgaNBcBOSbAkU1hitpehDxjIXgB9YAEAEAreFJiTJfltAPMI+ploNN6Lg9AxotMz09sHcsF6+UMIYAutzWKIWX7D/s6mjdtG9doCUBhEtwDEgJZo66SJZvn7jxUrNqbtMgyNEZ+UljsAkLCG9vj8d9u91NbWD55MQAYRoJCWJvMAAKWmErAvCYUccd+yet1wV+5NA88kZvjQ/F4Lb1ck0jF4LABNBFZIszqL3C1rbgP6kIKCagKAlEjVwYCCNtd3yQgJIRQAamuPTHTdebHnguhcIY4ZN/rjgbT1elUNSMIGNJCd2ZkFBCxB/TDLcj+mFNUAgKLMHaOBqLtYRgckle3PDGbGz352R3Zmekq+I/89mRbq/LJy5foB/fy9rAa0iG0biIuxPz/vo1EMIBAwCqDvNECFAkA6HEtYACaUn4QWAACceGLpcMtnDXEd4542BUFGhm9V97hCUrsARCBbk87PgOdbExtHAcC0aX6jAPriZAGIiLgkG9mZFB7do57Thn4n0cJ7eHHORJ/PC4AV9aJ767ZtjXXAwNVr9DYICLDSnrROFOZlTAEAf0Gd2aR9QIVrSZ139uzirIxYJjQlysXMw0kmI81t4Z2TmzmjFyc3A5CRSFc80tS5EQD8fn/ypwLrxAAj0kiVjSXOEzE3AX3j/zvNVUfmdB6anRH3gEk5zQDM400+Yw3wpcpDHP9f7LGGTjQQiUXjdX95aEG9Y10PjKIXvdlTBA1mj4DNyEiPHDwagRT3JsAcU70+WZxfhw+lw8gTh2aTbZ10ku/OVrz88j9leL1itivNe34D4DYQicXin853ezYOWAwgGrV77FpKLcAEoWNxZKbIiVdetmQCEZhNILD3CzOvxgZYpObY8xCPA0zCPNTkItG593vnHDctIyOtCIAWPTu6GQBicf1RX1jme7TPemdpCEDEAFvYQ7I7ceABkaMBUHWpmQ3QGyr9fskMPPyL/zq4KD02UUVjDIqZZ5pk+P1+YmYaNjz3W5ZlkTPjp+cC1dra+T4wsENbBIme7yuCDWgfNGmAoihIbTsdAJeW1piEoN5srMudQOrYEc2nZ2VoioMUsWUeTPKhiYhT0z2nJP61R0c/IONxhe3bd3zgun8DOBqMRY9ddiZnMJCCkIjFUZQVP/S6C64oIIIe6LLGfSsAUKOASlmU1fEd6C5o9giYOZ5JRSAQEESkX3rp7TFZ2WmzE978HuoPkFMGSJFw57aHH35izWf1wgAoAKWVI/89mGbAIIA0BBEppe3C3GjOkZOXnEEAqs2I8B6b/0Tgv//yoTnDsiPT0aW0q6UNSURFRYUAgInjx37Hl+L1AbDRoxsAxQDQ2Rl775FHbg8zsxzIoS1ODKAPfpxiSUAXxufF/pvBZNyA3pn/U4e1np+R0QlbkyZjSyWl+Q9AZOemfm+XR9wDJ1oIR9ijnfxKz9+nFwpACAtu3lmv3ohAUkW1HpYZPfLuy046iAhc6fcbK2DP/EES82rsi46/KK8oq+tsHYuDWUhz859k61TJEgBXL/zw0Jyc9INdZdCDvU4MCBmLRnnD5q3V3RTLwCkApZ22Xr21AogYSmmdld8uDpvZfgEALrjcZAXuCdWBEskMnDNv/dkjijrz7LitSJhYSvKZaQAR8dgJxT+2LNljoXVHiVNHuGt1RcXPVrlThgZYAai+KTFnAGBLqq4Yj8hq/v6t559fXFpaowIBU8DyTSmtqFFAiTU2v+0nQBO0TqEBtwkNX0kgwAKAfuqpxSMKi7O+A2jWGj2ydIVwUgC7Ivb8mpoaW2s94Fc9gmQfWumCScUsVZAfzz5s5qc/JQJXmJyAb0RVoMQiAj8TUKeOLu6cqiOWEmSCf8lGRYVTpHXQjNHXpKT40gEoIbiHOloIrRkbPt35PACEQgOf5+2mAlMfHTMaDEgdi/CE4s7LLjnjkqGortHGCvgmp3+pBpimj+i83vJEYEOAYOKoyXj6V1a+Mrx4WM5FjuErZI+FBRCtre3r7vxz5TvMTOXlA3/XK3a5mH2gewgEQSAVhx5a0JF7/hErfk1B6ApTIvzV7lOlXxIF9ZO/PuHMUcXRufHOmCJoSeyBKf5JptO/WhARH3bItF+lpaVkKKXcuhfqqQJAS0v4yVAoGIMTRBx4C0Cpvm9CyhBChTv15NGNP7ztp8dNF2eHlLkR+Aq96Z/KQ3Fq2kFjWn7nFe2sNTmxPzItAJNGSTMLIebZC/+1/MCCotyLAWgppejhewGAjEXjasWKDf/srhAGXAFwP+gcIpCtNOdlxzwnjm//MzPgrzSb6As3Q1WJJArqh4LRn4wf3nJArEtpiz3C2REaZEKASUF1NQQz46C5Y25PSfG5d+c9WRwGs6PZW1o6Fn3720d+zMxioKP/u2MA5OnxwLmvwmIho5EuNXVi+zHPVRx3EVFIVQVKTEL7Z3xKCJTWqN9eesrwgyY2XqfjUc0goYVys8qN8CcDVVVVVlkZ2cuXb/zhkIKs4wCt0KN7f3aiBu6Yx7r6tj85yqV6r8XILKfItO8VgBIMEUsRwmrUh0xM+X+/+cEPFpRWPLSVERAUDJroFoCK0hJBVGMvvbvh3sL8ppxoh60kPIJN9++kMv0BqMrKRaPGjiu4HYCCZtGzsDYBDA2CaG0Ob7jp4jtfTPQU2FvfTzhz5/v6pCGwUCBpU7zLw8UFTTmnH7by70SCUVotYI42J/BXVmP/8/rSyw8aFT6lKxJTkklqYaasJVV8xu3NeOSRUx/OzEjLAmyAZM/3r3P3Tw0NrXeFFt/Rib0U/OsWA1D9II8MqSSUBCAh4+1R+8AxbaVVd5RVUFmNzVX7d6FQpd8vRXlI3XLZhQd868COWwU3KWYhQBLm6j+pTn+LiNSqVVt+M2xYXik0bEDInoqLdsb/yNaWcOOif737EDMT9vKwF6cUoD8eHu2OMDIsy46G7bnjdgYevub486isxub9NB7AAPkrQ8x40XfGoR88UZRVlx6NSvKAiEnDXPsllfDH33lrhX/ChOE3ANqGgOxNsx5ngIigTRvr7rvgyjNaAAxo5d8XfiZw/7vjRAwVZ5mONn3S7B3333v5OYdSsMbeD4OChKoSSUT6oz/f8teJwyIzu7q0EgLCiH3yUFXFFhHZzz+96KjpM8c/JCVr7TRl7I2prAGIcDi6bfWSHf8vGU5/RwFADsi+l4KoKy5QkN2Udtxh6+dfdea5k8v2MyXAVSWSymrsN+847nfTJ9Z+NxZutyXB5Eck18kvy8rIfvPN9aOPKTv4ybQ0X5rWDCFkb/1kDUA0NbX/rvziI5qS4fR3QhL2QDQgZafxuVAi2gk1tnDnkCu+s2H+tX7/qP1ECRBXlVhUVmO/cstR1x4+acv1diRsA8IyPn8ynfxVFhGpqheXj5hx4PAF2TlpRQCUELJXE7S0VhqArKtr23T11X//m3PvnxxXPXuh+kjIaNhWY4q2jf/xyeIVy3PecWXBRzdVBUqssmCNvY8Kv6SyGvvl3xz9y5LJrb9X8VallCUFAUzG+E8in99evrxhxLix6a9mZHonQWsFIXppoTGEkBqAtWn9jqtCoas7gaskkqTHW79kAn7tAyEp462kRg7dMvGykzdU/f7Cs2aVBWtsrtq3LIFAICCkAFNZjf3GHaU3HntQ+++BRlvblhAmxS9pWLJkiYeI7JdfeOuQKVNyqjIyUyYBsHsv/AA0FABrx7aWFw85/ICn3ZZfSZPoYaWmcMJNHzgVQAqwpIyFlRqRXzv2e/Oii0YMPftMKntiATMk3MHjg9qcDJRYZcGgDZzoe/fu+P/NHbv1MjvaodgWUghz7ieLgq5w6nvj77+//vRJE4f+0+OR6U6mX2/ux3bl1jCEoHA4Enn7nRU/dQN/SbX0IsUz8J+HWIDAILJkV1jr4Tl16acc9MlLVbcccSURFBGYKwdn8RAziNkvy4I1dsB/yagV97W9MnfC5svsrnZbKyEhYIQ/Kfx9toLBoCYi/cmKLcEDp496Nj0jJV1rrXtR4vuZox9QCoDYtKn+ujPPPOpTAHst5/9LLQDNe9MSZUghRGcXc65spNIZ/Ifl9x86+5oHh11F5aG6wWYNOE09amwgpJ4JnnTWUWPf/9OQoTuL463KZmFZZEQ/GXx9ASe7z37qqaoRRx4+8y9FQ3NPAaC11iSE6IOoLEHruBLCa22rbayeNm3MXclm+u+yAJJgSeAhSTGWiHc1qhmjGr7718u3vvvPm07/TsIacG8JktZnrqz0S2ZQWbDGPvnkk4vf/MORj588Y+uTQ/Jri6OtQkF4LDIJPnvd3HeFUBORWv7xph8ce+yhSx3hV7ZT7ts309e0ViyEl8LtXc2vL/rogmQ0/XcpAIaivS1bTAogTWCSXe1KjczbPvrMmWueefeBwx+68vvfH14WrLEJjiLg5FEExK7gl5eHFBHj1f876YJ7z61fesSM2rMF6nW008tCQMJ09tnrgu+a++rt1z+csWN780szpo36W1ZWaiEABUirr6bxMmsArFhDrP+09qJzzy3bmIym/65NvPGhgz8aXdA4PRbVmpLBIiBAa9IWxSHTc0Rdg6dxU1PmzafcM/Mv9Svv7nD8txKrurpGB4MDL1mBQECUllaLsrLElaXAE4GjymeP6bpqXHHLoaQ6EO/0Kpaq15kjDAmpOmFnTID32JdAViZ6UIbuDnBHRADjiWiHW4G2L5skxJUs3O69CgCeeeztMQcdOvaaouKci1NTfV4grhyL3+rrAyUOwLN1S93vRo4quiFxvZi0DyrZFABBg7QHigCmiPJ5fBKWD9sastavbcj9852VQx955u1H6hxtC1FdUSKq0a/KgDgQoGpUi9KKGrU7HnFJ9su3bjtlUvG2y0fmhI+0PFGoiK3iTEII9Ml5YhTAHvn2FAqFhN/vp+4C9/Rj1VMOPnTKxfkFGRdmZKRlO4+DFdgN9PWt+NsArMaG9vlDCrK+zcwWAJXMz7rX9+5CExSkViJGFiQ5DUa5xy4PQ4CFgoSC5lQZjYJFNKaH5TeMG1YQvn3s5Q2//NX3j37wvc3Ffyd6ciXgTCBiBqG6RKK+kCtWhDgYRE8+BDGAkN8vCqbWUWlFIQsKKQoGGYBGkHDPtcfNnDWs65zC7He/O7YgOhIiDBXWutPWkGRJDxgKfVNiTdCOImSl9a4da0gIPACqroYoLQW7J70bZDvR98HSe8qGFKRflJOX8e309FQfwNBKKSGlAEj2reAztGYlhLBaWyIf//FP95/PzFRRUaGDzt5JXlOpdxaAhEYcPq8HUIQuu4sleag/4h3M0ESKPdIj4fWisc2y28NZ1TsaMp9+86P8V6/5x67Bit1fI1DttCX/spHLpaXub+prWJ4Npf/jo7N4/hdnHzRi6M7j83O7Tkr1xY8uyOsgxDthx5VSLIkIou8DEwxmD4AW7c09WMSP+Rc85INTNrT/WgCu4OPzn7+kJJASDJ45d8K4oaekZ6ackZOTOelzJ3Nvi3m+MuoHIWRjfXvz66++N/fMc7/1aWVlpSwvL0/6zi69UgCsia0U0Pub8l8ryuCpIwuai7sicS2FdOZZ9nHcg0FQiLPFQlnksShNA+xFfYsvFu3Keae903p9Y33q0jWRgqU/v+Wo7cCl8T0NR/qP/WXWvLkrpx+Qv/OgfK/vqKFZ8Zkpac1TMrNtgG1wZwxKw9bwCZAW/RXdZwakJE2axIddx7005dz75/mgfT3w0vZJF+AXFz6QedLZsyYVDs+dk5mZVpqbm3loRkba2N2+l9Jaa3by+EV/Bo4VANkZibUse2/N8UeWHvhesl759b0CYLa92V5ry4bR331hve/js2c2LM5Pb0qNxmJKgqQmBqHvio0cz0JACYLQzCCnw4LXikv4fAB5wDEvmttFZ2fUs6Mj5tlCJFZYAlvX1vq0Vqq109ZxaXmUBS0ERTOzszwZeZl2ZlcMU9M99vi8DDsvxaeK0jM7AWhAx6C6GFpLm0kTQwoCkXDLqPs+jYLAmllatpLpudbiD7N/XXzVWw+MUvFtQgrqQfXmPqEAAgEWwSDxggVLJx84Y9y9GekpE3xez1CPt/vz0Oxk8ZEA5EDEsxQAGYvZ7XV1seNGjkx/x+kfWDZoalqs3m5WKEB5O4p//PuqR1OuOeq0U2ZlPVOU25ARjbAS5JFMMbfLjUBvr8OYACYNIoaTUSckMSEe9zIrpRk2SxGmvDSZimwaC4vGguQxgMC44Z7d4pCwBEk7JrVQAGtA2YDN0HHNdpiUZgGGEIKFgGALRG4an4YWus+79xAAm222PKSlN9taun7Ybw6/+pXf8lXtkyEyCQD6o4HbYKC0FCIYhC2gji8uyjn6c+Y9AAhmIYiENSBX7lopCCljUd26es2W02fMGPdOskf8+0EBONuRgXggAHFR8I1X7r36qGNPn4Nni3KbiuPtMVsKspxMA91nQpI4dgnsmAUEIpAkEFhLxJidSBwxg+OOyFPnLsFxZyGz+w5gdt7J+WMiIosIbFEiQ8J1Zah7Pgf3fSs3xdApFtiWWfKNlSOuP/rqhb9nhohGvez1Ktea2r9riJTStnvyamZ4iHbv4d3mP/Wz7GslpJSdkVjz9q2dJ86YMe7dwSj8QB9e+wWD0Bv+VpJy6e1vvPNc1ZSy9duKaz050oKmOFg6yT4DsnkZzpBVCHKaLlhEZAHSYvcfQErn98IChEVEliCSgiAE4RtmHvet8Gtm5fNq0WYXyUUfF13mCP8lHiJon8/n5j+ZAkJyqiilEwfcKx/BFlLIxsb2unffWnPC+ANyBq3w96kCAIAxY2BXBUqsS+97bNUdD+ccu2bD6CUyV3qItK21xYIJ3NNR6vsQDEBoCUCBmMCabV8ay4bOIeEX38357rxfVt/rlEbfqz6/VCaleO/gRJt0HIDV0NC2fP78944oPe7A99wmIoO2j0WfB0rKgjV2ZaVf/qlmwaoDLlHzVqwZ+XdPWoolLRu2htbkheDYfr2ZJDO0sGHDB4a2vVmWtbVuxIan3htdeu4tVY8uuXe2h8q+pDkKGytgLxz6WgjSgPDU1jY8feONd5f94Aff+tRpH1Y2qJvY9EuktLw8pAKBgBD0Vvv0yxedv+jD0deG4/nsS1OCdMxW8O3PRiw0CdgMncq29mSkWqu3Fzz/02eHHXbZbc8vqQqUWHMuXRo3QpcsJ3/cBiwRjymx+pOtvx0xouCse+65rtkd5zXoJ7j021VJMBjUikFcCXnM/yy89dnlRcdvbS1a78tMsYTsVFrvtmVpXz/VyOmJSCycC36t7NRUFm06R7z6ydDfTz5/yenPPPNMXWWl00fAiF0yCD4YUEoIj9XWGtn80ccbTpo8deSvmVm416j7RIWXYEgG948iI4CpHKoqUGJd8JtXXr3ijsMO+eDTYY+SVSB9Pk3Mts27Uof3YfnXAkJb0BRVHlLsyUq3NrcWrXzx3RnHHvvz169nZhEIQJSXh8xMsL0cnXFb5NlCgAApt25pqHzgT6EjZs+e+LIb7NP7Uh2FFYnGnbyJfgwuJeIC5eV/bnz2PXw3FDjm1UMmeG8eVdhWgEiHjmnBRFLuq0MxbIK20MXeVK9sDufwyrXZd51+12E3NK6+rb2qKtFExLDXT31oJQgCkFZrS/u2Det3XDtr9qRHAKdd+GAO9n2pBaAVgAFoTV1eHlJOuywIf/D1B3/9t3GzPtgy9J5WVSi8aR5JZCvN+1bhvGYwWNspKUpYKdly0/ZR1QuWTj/6qB8v+lnT6tvaKyv9sqzMCH8SmPsagBaQsrMzzls21d376GNvz5o1e9Ij3Uz+fdI6swCPc73MDPTzxSol8m4q/ZLKQ7V/fw2X33vNCU+XTcm8cUJhw9GW6EI0HlesmDzsEUwKzrisxDh2jaRoYvQl5qPT61DBhtAEZp8XEr50a3tD1trlmwpuPem6fz8AvAH3+2tj8u+1pQKDQaQVQLvagO3c0bJg5Sdbb5o378A3u536+/QaWc61ksZAJpmQaw0g5BdUHnoFEK8svPXYsyYVN1w7Kq9jLrydiEdjmpWXyUn6dcuMKal3lQIpIgs+r5bwpKGuybtp6+ahd51310H3r159WzszKFTuF2QEf2/a+ayhtFMkJCUA1O1sfqd2S9NNB8+d8GJC8AHofV34XQtg7+BYAyFV6fdLf2VIEy14CuCn37r11P8qLmr4+dDs1iNSMrvAXRq2TbaGEOS2dEsemSdoYi2YtZDK8vgsCe3DtubUdWu2Zf39189P/9Mbb9zTDCx0Tn0KKcAI/9458133UkAKSGnbCi3NkYW1W+r/eNDs8fMduXd84f1B8Pe6AtgVGwiFFAjgSr8UZ5M64n8QAij0XPC44yYMb/3R0PToCbk50TRwG3TMhlLCZghikBCkKZEiy9Bwmo0Lx7z7TDjhmwY53Vx/YrdSANC7LincHDwmBjNDaE1CS5/HEvCmiLamNNQ1eN/YGM74y3E/O+VZ4BdhYBGqAiVWabBGmVN/IGScuvn1mgWEhgC7+1wCQCQSa2xv7Xxu/bodDx5xzOQ3XYHHE09ouT8Jfh8pAOeB20r12jFPCAhX+qU8O6RODyxYCGDhnVecPf6w0c3+gvyWs7LT22fn5cQs2BqI2bDZVqw9zE6kQDi9F5Xr5HmghQagYGlHkL/uNAcITOSEQ6ABZrAmJkgNaCZhk0dICR8IVoroak9DQ71vTUNX1nPLagsfO/+3TyxzNmI1uNIvUR7SZO71+82W3y34YMe0BwtBDAjh+vUSADoj0WhHuOvNtuZI5dvVy5//3qUnbXdN/USLcF1eTvulgrbconpmgJn39B6OWbNmZtln93cJRVBZ6Zd+f4iJnvgUwM2AuPnv1/7XzImjd56Ukxo+Oc8bPagwI56J9LiToh0naGVDK9KChSbEQcoDBYuUiIH5i2tHnHODmKFAYKZE2Q0JIkHSY9kEj5QQFmD70NDss9vb5If1rWmv128veP7U3//3m0B5zHkau+Iauq9PfK01E6En9cC8K+4lBv8gUneP2oBwFauWgCAI5zI7QTjSVdfZEX2vqal9wYoPtr185rmHrtn9Hk4p576SzNMrBSAFpwsfk09piT3sY6uV9ogUgRSvt893ViJCHghAlKJEfOumGvv7t1QuB7AcwM0/POO7I86eteOgzJzYUVnpHYekSz0lzauKs9OVsFJs1/pTsJQNsAWwAr5oECK5VXaSAPIB2uP8e1ygLaLQ0ZbWbFvxj8KRgmUdbb7Fb64Uy6/860ufJFwKwvPQVSUWqks1UVD3k48vpOxxV5vE67zYJ8oJyedarlbCvevoCIdjsfi2WEyvaGvpXNLQ1PL2668vX3bddd9t7ib0VF1dLUtLS9X+aOp/qQJo6MxcXFunClWX0tiDgZUMwBJKyUhmfNNOax0AhOoL+zyTJxiEDiYafwYCorq0WpSW1iiif2594BlsBTAfAJB/Yebfzt86fERxZESq8EzxiPi4oQXxtEhX12hppeaTjuZbgoTTqZUBIgZDa002yZSGrli0PcdHG+uadWdzPLM2HM9aIxBfdddLmfUvv/FkffcYgiBAvVZihe4u5PJQSDuFOzV9vjgVFRUAgKVL10cKi7K2ey1K087N1R4dmkIIisW5dfu2+kFbhVVd7dj8XR3RV9577+O7xo0Z8eHGDfWdUvG65cvX1P7gR9/eAXx25LZr4ouKCmj3tDfu2BedDiWTzh2Sm93J7Xv44mEA3l2fF1vd+GD7QH/wQACiYpqfUFBHKK3R9JUdRwSA431AEQFKAjsBjGWgmZ1N81Tsq7oVfUHH4b1gOpZkfOtbo3xtbXv+qLOyhmPZsk/jTU0vt+3TYUDHtKdQCOz3Q5OZxfb1CoDoiy3jPfTLKAnm91EgAJo2zU8FK+poV7ff0hrtnILgL/MAtHavEtwOwgCA+kLGiqmMiiCTKcJPGtyJvm6n52rU19fzihUr2G2/bdapJxZAj8dtuQEpGhwPnr4uUJbkp1uv/XdzIhoMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDIZ9lv8Py8SB+/rVRLwAAAAASUVORK5CYII=";

/* ------------------------------------------------------------------ */
/*  SEED DATA (mirrors the Brand Katha workbook)                       */
/* ------------------------------------------------------------------ */
const SEED = JSON.parse(`{"employees":[{"name":"Nitin Srinivas","role":"Manager","dept":"Management","salary":60000,"status":"Active","access":"admin","pin":"1234"},{"name":"Kshitij Sanjay Bhilare","role":"Video Editor","dept":"Design","salary":32000,"status":"Active","access":"member","pin":"1234"},{"name":"Shreya Gajanan Thakre","role":"Video Editor","dept":"Design","salary":32000,"status":"Active","access":"member","pin":"1234"},{"name":"Sourabh Taikar","role":"Website Developer","dept":"Development","salary":20000,"status":"Active","access":"member","pin":"1234"},{"name":"Khushi Mantri","role":"Graphic Designer","dept":"Design","salary":14000,"status":"Active","access":"member","pin":"1234"},{"name":"Parth Patwardhan","role":"Performance Marketer","dept":"Marketing","salary":25000,"status":"Active","access":"member","pin":"1234"},{"name":"Rita Pawar","role":"Social Media Manager / Admin","dept":"Marketing","salary":25000,"status":"Active","access":"manager","pin":"1234"},{"name":"Adarsh Manwade","role":"Website Developer","dept":"Development","salary":25000,"status":"Active","access":"member","pin":"1234"},{"name":"Sumit Ubale","role":"Video Editor","dept":"Design","salary":25000,"status":"Active","access":"member","pin":"1234"},{"name":"Saana Patil","role":"Graphic Designer","dept":"Design","salary":14000,"status":"Active","access":"member","pin":"1234"},{"name":"Deepak","role":"Performance Marketer (Part-Time)","dept":"Marketing","salary":10000,"status":"Active","access":"member","pin":"1234"}],"clients":[{"name":"AJEMS","retainer":250000,"owner":"Sanjay Kulkarni","scope":"SMM, Video, Design","status":"Active"},{"name":"Zenith Realty","retainer":180000,"owner":"Priya Menon","scope":"SMM, Design, Performance","status":"Active"},{"name":"GreenLeaf Organics","retainer":130000,"owner":"Rohan Desai","scope":"Performance, Design","status":"Active"},{"name":"UrbanThread Apparel","retainer":220000,"owner":"Riya Sharma","scope":"Design, Video, Website","status":"Active"},{"name":"MediCare Plus","retainer":160000,"owner":"Vikram Singh","scope":"Website, Design, SMM","status":"Active"},{"name":"FinEdge Capital","retainer":90000,"owner":"Rohan Desai","scope":"Performance, Design","status":"On Hold"}],"deliverables":[{"name":"Static Post","dept":"Design","desc":"Single-frame social media post"},{"name":"Carousel","dept":"Design","desc":"Multi-slide carousel post (up to 10 slides)"},{"name":"Story","dept":"Design","desc":"Vertical story creative"},{"name":"Banner","dept":"Design","desc":"Web / display banner"},{"name":"Flyer","dept":"Design","desc":"Promotional flyer"},{"name":"Brochure","dept":"Design","desc":"Multi-page brochure"},{"name":"Presentation","dept":"Design","desc":"Designed pitch / sales deck"},{"name":"Logo Design","dept":"Design","desc":"Single logo concept set"},{"name":"Brand Identity","dept":"Design","desc":"Full brand identity kit"},{"name":"Reel","dept":"Design","desc":"Short-form edited reel (<60s)"},{"name":"Motion Graphic Reel","dept":"Design","desc":"Animated / motion graphics reel"},{"name":"Corporate Video","dept":"Design","desc":"Long-form corporate film"},{"name":"Podcast","dept":"Design","desc":"Edited podcast episode"},{"name":"Landing Page","dept":"Development","desc":"Single conversion landing page"},{"name":"Website Page","dept":"Development","desc":"Standard website page build"},{"name":"Bug Fix","dept":"Development","desc":"Single defect resolution"},{"name":"Website Maintenance","dept":"Development","desc":"Monthly maintenance block"},{"name":"Ad Campaign","dept":"Marketing","desc":"Full paid-ad campaign setup"},{"name":"Campaign Optimization","dept":"Marketing","desc":"Ongoing campaign optimisation"},{"name":"Performance Report","dept":"Marketing","desc":"Analytics & performance report"},{"name":"Content Calendar","dept":"Marketing","desc":"Monthly content plan"},{"name":"Community Management","dept":"Marketing","desc":"Monthly community / engagement block"},{"name":"Social Media Report","dept":"Marketing","desc":"Monthly SMM performance report"}],"commitments":[{"client":"AJEMS","deliverable":"Reel","qty":40},{"client":"AJEMS","deliverable":"Static Post","qty":20},{"client":"AJEMS","deliverable":"Story","qty":30},{"client":"AJEMS","deliverable":"Carousel","qty":10},{"client":"AJEMS","deliverable":"Content Calendar","qty":1},{"client":"AJEMS","deliverable":"Community Management","qty":4},{"client":"Zenith Realty","deliverable":"Static Post","qty":25},{"client":"Zenith Realty","deliverable":"Carousel","qty":8},{"client":"Zenith Realty","deliverable":"Reel","qty":15},{"client":"Zenith Realty","deliverable":"Ad Campaign","qty":2},{"client":"Zenith Realty","deliverable":"Performance Report","qty":1},{"client":"Zenith Realty","deliverable":"Content Calendar","qty":1},{"client":"GreenLeaf Organics","deliverable":"Ad Campaign","qty":3},{"client":"GreenLeaf Organics","deliverable":"Campaign Optimization","qty":4},{"client":"GreenLeaf Organics","deliverable":"Performance Report","qty":2},{"client":"GreenLeaf Organics","deliverable":"Static Post","qty":15},{"client":"GreenLeaf Organics","deliverable":"Banner","qty":6},{"client":"UrbanThread Apparel","deliverable":"Carousel","qty":12},{"client":"UrbanThread Apparel","deliverable":"Reel","qty":20},{"client":"UrbanThread Apparel","deliverable":"Motion Graphic Reel","qty":4},{"client":"UrbanThread Apparel","deliverable":"Corporate Video","qty":1},{"client":"UrbanThread Apparel","deliverable":"Website Page","qty":3},{"client":"UrbanThread Apparel","deliverable":"Banner","qty":8},{"client":"MediCare Plus","deliverable":"Website Page","qty":4},{"client":"MediCare Plus","deliverable":"Landing Page","qty":2},{"client":"MediCare Plus","deliverable":"Website Maintenance","qty":4},{"client":"MediCare Plus","deliverable":"Static Post","qty":18},{"client":"MediCare Plus","deliverable":"Story","qty":20},{"client":"MediCare Plus","deliverable":"Content Calendar","qty":1}],"expenses":[{"name":"Software Costs","amount":45000},{"name":"Rent","amount":80000},{"name":"Internet","amount":8000},{"name":"Electricity","amount":12000},{"name":"Travel","amount":15000},{"name":"CA Fees","amount":10000},{"name":"Tea/Coffee","amount":6000},{"name":"Miscellaneous","amount":20000}],"otherRevenue":[{"name":"Project Revenue","amount":150000},{"name":"Website Revenue","amount":180000},{"name":"One-Time Revenue","amount":60000}],"settings":{"company":"Brand Katha","currency":"₹","emailDomain":"brandkatha.in","adminPin":"admin","defaultPin":"1234","defaultRole":"member","defaultDailyTarget":3,"workingDays":22,"greenT":0.8,"redT":0.95,"targetMargin":0.25,"currentMonth":"Jun-2026"},"departments":["Design","Marketing","Development","Management"],"trend":[{"month":"Apr-2026","revenue":1268000,"expenses":1011000},{"month":"May-2026","revenue":1296000,"expenses":1019000}],"reports":[]}`);

const clone = (o) => JSON.parse(JSON.stringify(o));
const STORAGE_KEY = "brandkatha:v7";
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const pad2 = (x) => String(x).padStart(2, "0");
/* All "today"/"now" are computed in IST (Asia/Kolkata, UTC+5:30) regardless of the viewer's timezone */
const istDate = () => { const n = new Date(); return new Date(n.getTime() + n.getTimezoneOffset() * 60000 + 19800000); };
const isoOf = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const dParts = (s) => { const p = String(s).split("-"); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); };
const monthOf = (d) => { if (!d) return ""; const p = String(d).split("-"); return `${MON[+p[1]-1]}-${p[0]}`; };
const ymOf = (d) => (d ? String(d).slice(0, 7) : "");
const todayISO = () => isoOf(istDate());
const nowTime = () => { const d = istDate(); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
const nowStamp = () => { const d = istDate(); return `${isoOf(d)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
const fmt12 = (t) => { const s = String(t == null ? "" : t); const m = s.match(/^(\d{1,2}):(\d{2})/); if (!m) return s; let H = +m[1]; const ap = H >= 12 ? "PM" : "AM"; H = H % 12 || 12; return `${H}:${m[2]} ${ap}`; };
const fmtStamp = (s) => { const str = String(s == null ? "" : s); const sp = str.split(" "); return sp.length >= 2 ? `${sp[0]} ${fmt12(sp[1])}` : str; };
const prettyDate = (s) => { if (!s) return ""; const p = String(s).split("-"); return p.length === 3 ? `${+p[2]} ${MON[+p[1]-1]} ${p[0]}` : s; };
const dowShort = (s) => { const d = dParts(s); return isNaN(d) ? "" : ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]; };
const isWeekend = (s) => { const d = dParts(s); const g = d.getDay(); return g === 0 || g === 6; };
const dowOf = (s) => { const d = dParts(s); return isNaN(d) ? -1 : d.getDay(); };
const isWeekendCfg = (s, settings) => { const wk = (settings && settings.weekendDays) || [0]; return wk.includes(dowOf(s)); };
const isHolidayDay = (s, settings) => ((settings && settings.holidays) || []).some((h) => h.date === s);
const isWorkingDay = (s, settings) => { const g = dowOf(s); return g >= 0 && !isWeekendCfg(s, settings) && !isHolidayDay(s, settings); };
const holidayName = (s, settings) => { const h = ((settings && settings.holidays) || []).find((x) => x.date === s); return h ? h.name : ""; };
const DOW_LABEL = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ATT_STATUS = ["present", "half", "wfh", "absent"];
const ATT_LABEL = { present: "Present", half: "Half-day", wfh: "Work from home", absent: "Absent" };
const ATT_COLOR = { present: "#2f8f5b", half: "#d98c1f", wfh: "#1f6feb", absent: "#c0392f" };
const ATT_TAG_LABEL = { sick: "Sick leave", paid: "Paid leave" };
const attValue = (rec) => { if (!rec) return 0; if (rec.status === "present" || rec.status === "wfh") return 1; if (rec.status === "half") return 0.5; return 0; };
const isLate = (rec, settings) => !!(rec && (rec.status === "present" || rec.status === "wfh" || rec.status === "half") && rec.inTime && settings && settings.loginTime && rec.inTime > settings.loginTime);
const isEarlyOut = (rec, settings) => !!(rec && (rec.status === "present" || rec.status === "wfh" || rec.status === "half") && rec.outTime && settings && settings.logoutTime && rec.outTime < settings.logoutTime);
const lateMins = (rec, settings) => isLate(rec, settings) ? Math.max(0, minsOf(rec.inTime) - minsOf(settings.loginTime || "10:00")) : 0;
const earlyMins = (rec, settings) => isEarlyOut(rec, settings) ? Math.max(0, minsOf(settings.logoutTime || "19:00") - minsOf(rec.outTime)) : 0;
const fmtMins = (m) => { m = Math.round(m || 0); const h = Math.floor(m / 60), mm = m % 60; return h ? (mm ? `${h}h ${mm}m` : `${h}h`) : `${mm}m`; };
const minsOf = (t) => { if (!t) return 0; const [h, m] = String(t).split(":").map(Number); return (h || 0) * 60 + (m || 0); };
const isPresentish = (rec) => !!(rec && (rec.status === "present" || rec.status === "wfh" || rec.status === "half"));
const isMissingOut = (rec, today) => !!(rec && isPresentish(rec) && rec.inTime && !rec.outTime && rec.date < (today || todayISO()));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const slug = (name) => String(name || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "");
const shade = (hex, pct) => {
  const h = String(hex || "#2f80ed").replace("#", "");
  if (h.length !== 6) return hex;
  let r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + (pct < 0 ? c * pct : (255 - c) * pct))));
  return "#" + [f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, "0")).join("");
};
function themeVars(settings) {
  const s = settings || {};
  const from = s.themeFrom || "#2f80ed";
  const solid = (s.themeMode || "gradient") === "solid";
  const to = solid ? shade(from, -0.22) : (s.themeTo || "#0b4ea2");
  const grad = solid ? from : `linear-gradient(100deg,${from},${to})`;
  const h = String(from || "#2f80ed").replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) || 0, g = parseInt(h.slice(2, 4), 16) || 0, b = parseInt(h.slice(4, 6), 16) || 0;
  return {
    "--accent": from, "--accent2": to, "--brand-grad": grad, "--brand-soft": shade(from, 0.86),
    "--side": shade(from, -0.62), "--side2": shade(from, -0.44),
    "--side-active": `rgba(${r}, ${g}, ${b}, 0.36)`, "--side-active2": `rgba(${r}, ${g}, ${b}, 0.10)`,
    "--side-icon": shade(from, 0.5),
  };
}
const safeUrl = (u) => { if (!u) return ""; const t = String(u).trim(); if (/^https?:\/\//i.test(t) || /^mailto:/i.test(t)) return t; if (/^[\w-]+(\.[\w-]+)+/.test(t) && !/\s/.test(t) && !/^[a-z]+:/i.test(t)) return "https://" + t; return ""; };
const minsBetween = (a, b) => { if (!a || !b) return 0; const [h1,m1]=a.split(":").map(Number), [h2,m2]=b.split(":").map(Number); return (h2*60+m2)-(h1*60+m1); };
const hoursBetween = (a, b) => Math.max(0, minsBetween(a, b) / 60);
const dateRange = (from, to) => { const out=[]; let d=dParts(from), end=dParts(to); if(isNaN(d)||isNaN(end)||d>end) return from?[from]:[]; while(d<=end){ out.push(isoOf(d)); d.setDate(d.getDate()+1);} return out; };
const lastNDates = (n) => { const out=[]; const base=istDate(); for(let i=n-1;i>=0;i--){ const x=new Date(base.getFullYear(), base.getMonth(), base.getDate()-i); out.push(isoOf(x)); } return out; };
const MONF = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const addDays = (iso, n) => { const d = dParts(iso); d.setDate(d.getDate() + n); return isoOf(d); };
const addMonthsIso = (iso, n) => { const d = dParts(iso); d.setMonth(d.getMonth() + n); return isoOf(d); };
const weekStartOf = (iso) => { const d = dParts(iso); const g = d.getDay(); return addDays(iso, g === 0 ? -6 : 1 - g); };
const monthBoundsOf = (iso) => { const [y, m] = iso.split("-").map(Number); return [`${y}-${pad2(m)}-01`, `${y}-${pad2(m)}-${pad2(new Date(y, m, 0).getDate())}`]; };
const labelToYm = (label) => { const p = String(label || "").split("-"); const mi = MON.indexOf(p[0]); return mi >= 0 && p[1] ? `${p[1]}-${pad2(mi + 1)}` : ymOf(todayISO()); };
const periodBounds = (mode, anchor) => {
  if (mode === "day") return [anchor, anchor];
  if (mode === "week") { const s = weekStartOf(anchor); return [s, addDays(s, 6)]; }
  return monthBoundsOf(anchor);
};
const periodLabel = (mode, anchor) => {
  if (mode === "day") return `${dowShort(anchor)}, ${prettyDate(anchor)}`;
  if (mode === "week") { const s = weekStartOf(anchor), e = addDays(s, 6); const sp = s.split("-"), ep = e.split("-"); return sp[1] === ep[1] ? `${+sp[2]}–${+ep[2]} ${MON[+sp[1]-1]} ${sp[0]}` : `${+sp[2]} ${MON[+sp[1]-1]} – ${+ep[2]} ${MON[+ep[1]-1]} ${ep[0]}`; }
  const p = anchor.split("-"); return `${MONF[+p[1]-1]} ${p[0]}`;
};
const shiftAnchor = (mode, anchor, dir) => mode === "day" ? addDays(anchor, dir) : mode === "week" ? addDays(anchor, dir * 7) : addMonthsIso(anchor, dir);
const overlapsPeriod = (start, due, ps, pe) => { const a = start || due, b = due || start; if (!a && !b) return false; return a <= pe && b >= ps; };


const ALL_PERMS = ["dashboard","tasks","approvals","report","attendance","clients","employees","deliverables","capacity","performance","profit","dept","trends","guide","hiring","finances","payroll","users","settings"];
const ROLE_PRESETS = {
  admin: ALL_PERMS.slice(),
  manager: ["dashboard","tasks","approvals","report","attendance","clients","capacity","performance","dept","trends","guide"],
  member: [],
};
const ROLE_LABEL = { admin: "Admin", manager: "Manager", member: "Employee" };
const ROLE_OPTIONS = [["member", "Employee"], ["manager", "Manager"], ["admin", "Admin"]];
/* modules that the admin can switch on/off globally (dashboard/users/settings are always on) */
const MODULE_LIST = [
  ["tasks", "Tasks & Targets"], ["approvals", "Approvals"], ["report", "Daily Report"], ["attendance", "Attendance"], ["clients", "Clients"],
  ["employees", "Team"], ["deliverables", "Deliverables"], ["capacity", "Capacity"],
  ["performance", "Performance"], ["profit", "Profitability"], ["dept", "Departments"],
  ["hiring", "Hiring Simulator"], ["finances", "Finances"], ["payroll", "Payroll"],
];
const TASK_STATUS = ["Open", "In Progress", "Done", "Blocked"];
const TASK_STATUS_COLOR = { "Open": "#7d93ad", "In Progress": "#1f6feb", "Done": "#2f8f5b", "Blocked": "#c0392f" };
const TASK_PRIORITY = ["Low", "Normal", "High"];
const TASK_PRIORITY_COLOR = { "Low": "#7d93ad", "Normal": "#1f6feb", "High": "#c0392f" };
const moduleOn = (settings, key) => !(settings && settings.modules && settings.modules[key] === false);
/* approval workflow: which actions can require a senior's sign-off, configured per role in Settings → Approvals */
const APPROVAL_TYPES = [
  ["task", "New tasks", "When a person adds a task for themselves"],
  ["transfer", "Task transfers", "When a task is moved to another person"],
  ["overtime", "Overtime work", "Tasks logged after official hours"],
  ["recheckin", "Re-check-in", "Returning to work after an early checkout"],
];
const APPROVAL_ROLES = [["member", "Employee"], ["manager", "Manager"], ["admin", "Admin"]];
// does an action of `type` by this user need approval? owner is never gated
const needsApproval = (settings, user, type) => { if (!user || user.isOwner) return false; const a = settings && settings.approvals && settings.approvals[type]; return !!(a && a[user.role]); };
const needRepInitial = (settings, user) => !!(user && !user.isOwner && settings && settings.reportApproval && settings.reportApproval.initial);
const needRepEdit = (settings, user) => !!(user && !user.isOwner && (settings && settings.reportApproval ? settings.reportApproval.edited !== false : true));
const taskApproved = (t) => !t || t.approval === undefined || t.approval === "approved";
const taskPending = (t) => !!(t && t.approval === "pending");
// ===== activity log (audit trail) =====
const ACT_CAP = 4000;
const ACT_LABEL = { task_create: "Task created", task_update: "Task edited", task_delete: "Task deleted", task_worked: "Worked day", edit_request: "Edit requested", edit_approve: "Edit approved", edit_reject: "Edit rejected", transfer_request: "Transfer requested", transfer_approve: "Transfer approved", transfer_reject: "Transfer rejected", approval_approve: "Work approved", approval_reject: "Work rejected", report_submit: "Report submitted", report_edit_request: "Report change requested", report_edit_approve: "Report change approved", report_edit_reject: "Report change rejected", report_edit_dismiss: "Report change dismissed", attendance: "Attendance" };
const ACT_CAT = { task_create: "create", task_update: "edit", task_delete: "delete", task_worked: "edit", edit_request: "request", edit_approve: "approve", edit_reject: "reject", transfer_request: "request", transfer_approve: "approve", transfer_reject: "reject", approval_approve: "approve", approval_reject: "reject", report_submit: "create", report_edit_request: "request", report_edit_approve: "approve", report_edit_reject: "reject", report_edit_dismiss: "edit", attendance: "att" };
const logEntry = (user, action, target, detail, entity) => ({ id: uid(), at: nowStamp(), actor: (user && user.name) || "—", role: (user && (user.isOwner ? "owner" : user.role)) || "", action, target: target || "", detail: detail || "", entity: entity || "" });
const pushLog = (d, entry) => { const a = [...(d.activity || []), entry]; return a.length > ACT_CAP ? a.slice(a.length - ACT_CAP) : a; };
// role-aware notifications for the header bell
function computeNotifications(data, user) {
  if (!user) return [];
  const out = [];
  const me = user.name;
  const today = todayISO();
  const isMgr = !!(user.isOwner || user.access === "admin" || user.access === "manager");
  const isAdmin = !!(user.isOwner || user.access === "admin");
  if (isMgr) {
    const pend = (data.tasks || []).filter((t) => t.approval === "pending").length + (data.tasks || []).filter((t) => t.transfer && t.transfer.status === "pending").length + (data.tasks || []).filter((t) => t.editReq && t.editReq.status === "pending").length + (data.attendance || []).filter((r) => r.recheckin && r.recheckin.status === "pending").length + (data.reports || []).filter((r) => r.editReq && r.editReq.status === "pending").length + (data.reports || []).filter((r) => r.status === "pending").length;
    if (pend) out.push({ id: "appr", tone: "warn", text: `${pend} item${pend > 1 ? "s" : ""} awaiting your approval`, view: "approvals", surface: "console" });
  }
  const myOverdue = (data.tasks || []).filter((t) => t.assignee === me && t.due && t.due < today && t.status !== "Done" && t.status !== "Blocked" && !isMulti(t)).length;
  if (myOverdue) out.push({ id: "myover", tone: "bad", text: `You have ${myOverdue} overdue task${myOverdue > 1 ? "s" : ""}`, view: "mytasks", surface: "workspace" });
  const myDue = (data.tasks || []).filter((t) => t.assignee === me && t.due === today && t.status !== "Done" && t.status !== "Blocked").length;
  if (myDue) out.push({ id: "mydue", tone: "info", text: `${myDue} task${myDue > 1 ? "s" : ""} due today`, view: "mytasks", surface: "workspace" });
  const myAtt = (data.attendance || []).find((r) => r.employee === me && r.date === today);
  if (myAtt && myAtt.inTime && !myAtt.outTime) out.push({ id: "checkout", tone: "warn", text: "You're still checked in — remember to check out", view: "myattendance", surface: "workspace" });
  if (isMgr) {
    const teamOverdue = (data.tasks || []).filter((t) => t.due && t.due < today && t.status !== "Done" && t.status !== "Blocked" && !isMulti(t)).length;
    if (teamOverdue) out.push({ id: "teamover", tone: "bad", text: `${teamOverdue} overdue task${teamOverdue > 1 ? "s" : ""} across the team`, view: "tasks", surface: "console" });
  }
  if (isAdmin) {
    const draft = (data.payruns || []).find((p) => p.status === "draft");
    if (draft) out.push({ id: "paydraft", tone: "info", text: `Payrun for ${monthOf(draft.month)} is awaiting approval`, view: "payroll", surface: "console" });
    const pd = data.settings && data.settings.payroll && data.settings.payroll.payDay;
    if (pd && !isNaN(+pd)) { const d0 = istDate(); const dim = new Date(d0.getFullYear(), d0.getMonth() + 1, 0).getDate(); const target = Math.min(+pd, dim); const diff = target - d0.getDate(); if (diff >= 0 && diff <= 3) out.push({ id: "payday", tone: "info", text: diff === 0 ? "Payday is today" : `Payday in ${diff} day${diff > 1 ? "s" : ""}`, view: "payroll", surface: "console" }); }
    const onNotice = (data.employees || []).filter((e) => e.status === "Notice" && e.exitDate && e.exitDate >= today).length;
    if (onNotice) out.push({ id: "exits", tone: "warn", text: `${onNotice} employee${onNotice > 1 ? "s" : ""} serving notice`, view: "employees", surface: "console" });
    const onboarding = (data.employees || []).filter((e) => e.status === "Onboarding").length;
    if (onboarding) out.push({ id: "onbo", tone: "info", text: `${onboarding} employee${onboarding > 1 ? "s" : ""} onboarding`, view: "employees", surface: "console" });
    (data.employees || []).filter((e) => (e.status === "Notice" || e.status === "Exited") && e.settleDate).forEach((e) => { const diff = Math.round((new Date(e.settleDate + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000); if (diff >= 0 && diff <= 5) out.push({ id: "settle-" + e.name, tone: "warn", text: diff === 0 ? `F&F settlement for ${e.name.split(" ")[0]} is due today` : `F&F settlement for ${e.name.split(" ")[0]} in ${diff} day${diff > 1 ? "s" : ""}`, view: "employees", surface: "console" }); });
  }
  return out;
}
const taskRejected = (t) => !!(t && t.approval === "rejected");
// a task contributes to reporting only when it isn't pending or rejected
const taskCounts = (t) => taskApproved(t);
const targetOfEmp = (e, settings) => (e && e.dailyTarget != null && e.dailyTarget !== "" ? +e.dailyTarget : (+(settings && settings.defaultDailyTarget) || 3));
// Effort bands: human labels for task size; `hours` is the representative weight used only for cost allocation.
const EFFORT_BANDS = [
  { id: "xs", label: "< 1 hr", short: "<1h", hours: 0.5 },
  { id: "s", label: "1–3 hrs", short: "1–3h", hours: 2 },
  { id: "m", label: "3–5 hrs", short: "3–5h", hours: 4 },
  { id: "l", label: "5–8 hrs", short: "5–8h", hours: 6.5 },
  { id: "xl", label: "8+ hrs", short: "8h+", hours: 10 },
];
const DEFAULT_BAND = "s";
const bandOf = (id) => EFFORT_BANDS.find((b) => b.id === id) || null;
const bandHours = (id) => { const b = bandOf(id); return b ? b.hours : bandOf(DEFAULT_BAND).hours; };
const bandLabel = (id) => { const b = bandOf(id); return b ? b.label : ""; };
// resolve a task's effort: explicit task band → its deliverable's default band → global default
function taskEffortBand(t, deliverables) {
  if (t && t.effort && bandOf(t.effort)) return t.effort;
  const del = (deliverables || []).find((x) => x.name === (t && t.deliverable));
  if (del && del.effort && bandOf(del.effort)) return del.effort;
  return DEFAULT_BAND;
}
const taskEffortHours = (t, deliverables) => bandHours(taskEffortBand(t, deliverables));
const ordinal = (n) => { n = +n; if (!n) return ""; const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
// Final-settlement date: the regular pay day on/after the last working day, else month-end fallback
const settleDateFor = (lastDay, settings) => {
  if (!lastDay) return "";
  const [y, m, d] = String(lastDay).split("-").map(Number);
  const pd = settings && settings.payroll && +settings.payroll.payDay;
  if (pd && pd >= 1 && pd <= 31) {
    let yy = y, mm = m;
    let day = Math.min(pd, new Date(yy, mm, 0).getDate());
    if (day < d) { mm++; if (mm > 12) { mm = 1; yy++; } day = Math.min(pd, new Date(yy, mm, 0).getDate()); }
    return `${yy}-${pad2(mm)}-${pad2(day)}`;
  }
  return `${y}-${pad2(m)}-${pad2(new Date(y, m, 0).getDate())}`;
};
const pad2m = (m) => (m < 10 ? "0" + m : "" + m);
const lastNMonths = (endYm, n) => { const out = []; let [y, m] = String(endYm).split("-").map(Number); for (let i = 0; i < n; i++) { out.unshift(`${y}-${pad2m(m)}`); m--; if (m < 1) { m = 12; y--; } } return out; };
// month-over-month achievement + capacity utilization from task data (real per-month, not a snapshot)
function taskTrends(data, endYm, n) {
  const months = lastNMonths(endYm, n);
  const tasks = (data.tasks || []).filter(taskCounts);
  const active = (data.employees || []).filter(isEmpActive);
  const wd = (data.settings && data.settings.workingDays) || 22;
  const capTotal = active.reduce((s, e) => s + targetOfEmp(e, data.settings) * wd, 0);
  const team = months.map((ym) => {
    const inM = tasks.filter((t) => ymOf(t.due) === ym);
    const assigned = inM.length;
    const done = inM.filter((t) => t.status === "Done").length;
    return { ym, label: monthOf(ym), assigned, done, ach: assigned ? done / assigned : 0, util: capTotal ? assigned / capTotal : 0 };
  });
  const perPerson = {};
  active.forEach((e) => {
    perPerson[e.name] = months.map((ym) => {
      const inM = tasks.filter((t) => t.assignee === e.name && ymOf(t.due) === ym);
      const assigned = inM.length; const done = inM.filter((t) => t.status === "Done").length;
      const cap = targetOfEmp(e, data.settings) * wd;
      return { ym, label: monthOf(ym), assigned, done, ach: assigned ? done / assigned : 0, util: cap ? assigned / cap : 0 };
    });
  });
  return { months, team, perPerson, capTotal };
}
const taskLabel = (t) => t.deliverable ? `${t.deliverable}${+t.quantity > 1 ? " ×" + t.quantity : ""}` : (t.title || "Task");
const isMulti = (t) => t && t.type === "multi";
// task-days a multi-day task reserves within the given month (ym key)
function multiReservedInMonth(t, ym, todayD, settings) {
  const worked = (t.workedDates || []).filter((x) => ymOf(x) === ym).length;
  if (t.status === "Done" || t.status === "Blocked") return worked;
  if (!t.due) { // open-ended: worked days, plus today if active this month and not yet worked
    const activeToday = ymOf(todayD) === ym ? 1 : 0;
    const workedToday = (t.workedDates || []).includes(todayD) ? 1 : 0;
    return worked + Math.max(activeToday - workedToday, 0);
  }
  // deadlined: working days from start..deadline that land in this month
  const start = t.createdAt && t.createdAt < t.due ? t.createdAt : t.due;
  let count = 0, cur = start, guard = 0;
  while (cur <= t.due && guard < 500) { if (ymOf(cur) === ym && isWorkingDay(cur, settings)) count++; cur = addDays(cur, 1); guard++; }
  return Math.max(count, worked);
}

const withDefaults = (d) => {
  d = d || {};
  if (!Array.isArray(d.tasks)) d.tasks = [];
  if (!Array.isArray(d.reports)) d.reports = [];
  if (!Array.isArray(d.commitments)) d.commitments = [];
  if (!Array.isArray(d.otherRevenue)) d.otherRevenue = [];
  if (!Array.isArray(d.expenses)) d.expenses = [];
  if (!Array.isArray(d.payruns)) d.payruns = [];
  if (!Array.isArray(d.attendance)) d.attendance = [];
  if (!Array.isArray(d.activity)) d.activity = [];
  if (!d.security || typeof d.security !== "object") d.security = { log: [], streak: 0, lockUntil: 0 };
  d.settings = d.settings || {};
  const S = d.settings;
  const def = (k, v) => { if (S[k] === undefined || S[k] === null || S[k] === "") S[k] = v; };
  def("company", "Brand Katha"); def("currency", "₹"); def("adminPin", "admin"); def("emailDomain", "brandkatha.in");
  def("companyAddress", "Pune, Maharashtra 411038, India");
  def("themeMode", "gradient"); def("themeFrom", "#2f80ed"); def("themeTo", "#0b4ea2"); def("logo", "");
  if (!d.settings.payroll || typeof d.settings.payroll !== "object") d.settings.payroll = { applyDeductions: false, payDay: "", components: [{ id: uid(), name: "Professional Tax", type: "fixed" }] };
  if (Array.isArray(d.settings.payroll.components)) d.settings.payroll.components = d.settings.payroll.components.map((c) => (c.type ? c : { ...c, type: "fixed" }));
  (d.employees || []).forEach((e) => { if (!e.status) e.status = "Active"; if (!Array.isArray(e.history)) e.history = []; if (!Array.isArray(e.salaryHistory)) e.salaryHistory = []; });
  (d.clients || []).forEach((c) => { if (!c.status) c.status = "Active"; if (!Array.isArray(c.history)) c.history = []; if (!Array.isArray(c.retainerHistory)) c.retainerHistory = []; });
  def("defaultRole", "member"); def("defaultPin", "1234"); def("defaultDailyTarget", 3);
  if (!Array.isArray(S.dashboard)) S.dashboard = DASH_DEFAULT;
  def("greenT", 0.8); def("redT", 0.95); def("targetMargin", 0.25); def("currentMonth", monthOf(todayISO()));
  def("loginTime", "10:00"); def("logoutTime", "19:00"); def("hideTips", false); def("workingHoursPerDay", 8);
  if (!Array.isArray(S.weekendDays)) S.weekendDays = [0];
  else if (S.weekendDays.length === 2 && S.weekendDays.includes(0) && S.weekendDays.includes(6) && !S._weekendCustomized) S.weekendDays = [0];
  if (!Array.isArray(S.holidays)) S.holidays = [];
  if (!S.modules) { S.modules = {}; MODULE_LIST.forEach(([k]) => (S.modules[k] = true)); }
  else MODULE_LIST.forEach(([k]) => { if (S.modules[k] === undefined) S.modules[k] = true; });
  if (!S.rolePerms) S.rolePerms = { admin: ROLE_PRESETS.admin.slice(), manager: ROLE_PRESETS.manager.slice(), member: ROLE_PRESETS.member.slice() };
  if (!S.rolePerms.admin) S.rolePerms.admin = ROLE_PRESETS.admin.slice();
  // new core perm: ensure admins & managers can reach Approvals on upgrade
  ["admin", "manager"].forEach((rk) => { if (Array.isArray(S.rolePerms[rk]) && !S.rolePerms[rk].includes("approvals")) S.rolePerms[rk].push("approvals"); });
  ["admin", "manager"].forEach((rk) => { if (Array.isArray(S.rolePerms[rk]) && !S.rolePerms[rk].includes("trends")) S.rolePerms[rk].push("trends"); });
  ["admin", "manager"].forEach((rk) => { if (Array.isArray(S.rolePerms[rk]) && !S.rolePerms[rk].includes("guide")) S.rolePerms[rk].push("guide"); });
  if (!S.approvals || typeof S.approvals !== "object") S.approvals = {};
  APPROVAL_TYPES.forEach(([k]) => { if (!S.approvals[k] || typeof S.approvals[k] !== "object") S.approvals[k] = { member: true, manager: false, admin: false }; });
  if (!S.reportApproval || typeof S.reportApproval !== "object") S.reportApproval = { initial: false, edited: true };
  if (S.reportApproval.initial === undefined) S.reportApproval.initial = false;
  if (S.reportApproval.edited === undefined) S.reportApproval.edited = true;
  (d.reports || []).forEach((r) => { if (!r.status) r.status = "submitted"; });
  const seen = {};
  (d.employees || []).forEach((e) => {
    if (!e.access) e.access = "member";
    if (!Array.isArray(e.perms)) e.perms = ROLE_PRESETS[e.access] ? ROLE_PRESETS[e.access].slice() : [];
    if (e.pin == null) e.pin = randPin();
    if (!e.firstName && !e.lastName) { const parts = String(e.name || "").trim().split(/\s+/); e.firstName = parts[0] || ""; e.lastName = parts.length > 1 ? parts[parts.length - 1] : ""; e.middleName = parts.length > 2 ? parts.slice(1, -1).join(" ") : ""; }
    const localBase = `${slug(e.firstName)}${(e.lastName || "").trim() ? "." + slug(e.lastName) : ""}` || slug(e.name);
    const sl = localBase;
    if (!e.email) { let base = sl; if (seen[sl]) base = base + (seen[sl] + 1); e.email = `${base}@${S.emailDomain}`; }
    if (!e.username) e.username = sl + (seen[sl] ? String(seen[sl] + 1) : "");
    seen[sl] = (seen[sl] || 0) + 1;
  });
  /* normalise any tasks to the unified shape */
  d.tasks.forEach((t) => {
    if (!t.id) t.id = uid();
    if (!t.assignee && t.employee) t.assignee = t.employee;
    if (t.quantity == null) t.quantity = 1;
    if (!t.priority) t.priority = "Normal";
    if (!t.status) t.status = "Open";
    if (t.notes == null) t.notes = "";
    if (t.due == null) t.due = "";
    if (t.type !== "multi") t.type = "normal";
    if (!Array.isArray(t.workedDates)) t.workedDates = [];
  });
  if (!d.tasks.length && Array.isArray(d.employees)) d.tasks = seedTasks(d);
  return d;
};
function seedTasks(d) {
  const active = (d.employees || []).filter((e) => isEmpActive(e));
  const clients = (d.clients || []).filter((c) => isClientActive(c)).map((c) => c.name);
  const delByDept = {};
  (d.deliverables || []).forEach((x) => { (delByDept[x.dept] = delByDept[x.dept] || []).push(x.name); });
  const days = lastNDates(3); const lastDay = days[days.length - 1];
  const out = []; const S = d.settings;
  active.forEach((e, ei) => {
    const tgt = targetOfEmp(e, S);
    const dels = delByDept[e.dept] || ["Task"];
    days.forEach((day, di) => {
      for (let j = 0; j < tgt; j++) {
        const del = dels[(j + di) % dels.length];
        const client = clients.length ? clients[(ei + j + di) % clients.length] : "";
        let status;
        if (day < lastDay) status = (j === 0 && ei % 3 === 0) ? "Open" : "Done";
        else status = j < tgt - 1 ? "Done" : (ei % 4 === 0 ? "In Progress" : "Open");
        out.push({ id: uid(), client, assignee: e.name, deliverable: del, quantity: 1,
          priority: ei % 5 === 0 && j === 0 ? "High" : "Normal", due: day, status, type: "normal", workedDates: [],
          createdBy: "Owner", createdAt: day, doneAt: status === "Done" ? day : "", notes: "" });
      }
    });
  });
  // a few multi-day (long-running) demo tasks
  const pickDel = (dept, fallback) => (delByDept[dept] && delByDept[dept][0]) || fallback;
  const editors = active.filter((e) => e.dept === "Design");
  const devs = active.filter((e) => e.dept === "Development");
  const mk = (emp, del, client, startBack, deadlineFwd, worked) => out.push({
    id: uid(), client: client || "", assignee: emp, deliverable: del, quantity: 1,
    priority: "Normal", due: addDays(lastDay, deadlineFwd), status: "In Progress", type: "multi",
    workedDates: worked, createdBy: "Owner", createdAt: addDays(lastDay, -startBack), doneAt: "", notes: "",
  });
  if (editors[0] && clients.length) mk(editors[0].name, pickDel("Design", "Corporate Video"), clients[0], 2, 3, [days[0], days[1], lastDay]);
  if (devs[0] && clients.length) mk(devs[0].name, pickDel("Development", "Website"), clients[clients.length > 1 ? 1 : 0], 1, 5, [lastDay]);
  return out;
}
const empPin = (emp) => (emp && emp.pin ? String(emp.pin) : "1234");
const randPin = () => String(Math.floor(1000 + Math.random() * 9000));
const dedSum = (arr) => (Array.isArray(arr) ? arr.reduce((s, c) => s + (+c.amount || 0), 0) : 0);
const globalDeds = (settings) => (settings && settings.payroll && Array.isArray(settings.payroll.components) ? settings.payroll.components : []);
const empDeductions = (emp, settings) => (emp && Array.isArray(emp.deductions) ? emp.deductions : globalDeds(settings));
// resolve a deduction component to a rupee amount against a base salary; supports fixed ₹, percent %, and legacy {amount}
const resolveDed = (c, base) => {
  if (!c) return 0;
  const type = c.type || "fixed";
  const v = +(c.value != null ? c.value : c.amount) || 0;
  return type === "percent" ? Math.round((+base || 0) * v / 100) : Math.round(v);
};
const dedTypeLabel = (c) => ((c && c.type === "percent") ? "%" : "₹");
// ---- lifecycle: employee & client states ----
// Employee status ∈ Onboarding | Active | Notice | Exited (legacy: Inactive). joinDate / exitDate are ISO yyyy-mm-dd.
const EMP_STATES = ["Onboarding", "Active", "Notice", "Exited"];
const isEmpActive = (e) => { if (!e) return false; const s = e.status || "Active"; if (s === "Exited" || s === "Inactive") return false; if (s === "Onboarding") return !e.joinDate || e.joinDate <= todayISO(); return true; }; // currently employed & working: Active, Notice, started Onboarding
const empEmployedInMonth = (e, ym) => { if (!e) return false; const s = e.status || "Active"; const joinYm = e.joinDate ? ymOf(e.joinDate) : null; const exitYm = e.exitDate ? ymOf(e.exitDate) : null; if (joinYm && ym < joinYm) return false; if (exitYm) return ym <= exitYm; if (s === "Exited" || s === "Inactive") return false; return true; }; // employed during month ym (final month included via exitDate)
const salaryAsOf = (e, ym) => { if (!e) return 0; const h = Array.isArray(e.salaryHistory) ? e.salaryHistory.filter((x) => x.from && ymOf(x.from) <= ym).sort((a, b) => (a.from < b.from ? 1 : -1)) : []; return h.length ? (+h[0].amount || 0) : (+e.salary || 0); }; // salary effective in month ym
// Client status ∈ Active | On Hold | Churned (closed). startDate / closeDate are ISO yyyy-mm-dd.
const isClientActive = (c) => !!c && (c.status || "Active") === "Active";
const clientActiveInMonth = (c, ym) => { if (!c) return false; const s = c.status || "Active"; const startYm = c.startDate ? ymOf(c.startDate) : null; const closeYm = c.closeDate ? ymOf(c.closeDate) : null; if (startYm && ym < startYm) return false; if (closeYm) return ym <= closeYm; return s === "Active"; }; // contributes retainer in month ym (revenue counts through the close month)
const retainerAsOf = (c, ym) => { if (!c) return 0; const h = Array.isArray(c.retainerHistory) ? c.retainerHistory.filter((x) => x.from && ymOf(x.from) <= ym).sort((a, b) => (a.from < b.from ? 1 : -1)) : []; return h.length ? (+h[0].amount || 0) : (+c.retainer || 0); }; // retainer effective in month ym
const pushHist = (entity, ev) => ({ ...entity, history: [...(Array.isArray(entity.history) ? entity.history : []), ev] });
const EMP_STAT_META = { Onboarding: { c: "#6b46e8", b: "#efeaff" }, Active: { c: "#1f6f43", b: "#e7f5ec" }, Notice: { c: "#b3791b", b: "#fdf3e2" }, Exited: { c: "#8794a4", b: "#eef1f5" }, Inactive: { c: "#8794a4", b: "#eef1f5" } };
const empStatMeta = (s) => EMP_STAT_META[s] || EMP_STAT_META.Active;
const CLIENT_STAT_META = { Active: { c: "#1f6f43", b: "#e7f5ec" }, "On Hold": { c: "#b3791b", b: "#fdf3e2" }, Churned: { c: "#b03a21", b: "#fbe9e4" }, Closed: { c: "#8794a4", b: "#eef1f5" } };
const clientStatMeta = (s) => CLIENT_STAT_META[s] || CLIENT_STAT_META.Active;
const inWordsINR = (num) => {
  num = Math.round(+num || 0);
  if (num === 0) return "Zero";
  const a = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const two = (n) => (n < 20 ? a[n] : b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : ""));
  const three = (n) => (n >= 100 ? a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + two(n % 100) : "") : two(n));
  let out = "", crore = Math.floor(num / 10000000); num %= 10000000;
  let lakh = Math.floor(num / 100000); num %= 100000;
  let thou = Math.floor(num / 1000); num %= 1000;
  if (crore) out += three(crore) + " Crore ";
  if (lakh) out += two(lakh) + " Lakh ";
  if (thou) out += two(thou) + " Thousand ";
  if (num) out += three(num);
  return out.trim();
};
let CURRENCY = "₹";
const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const fmtINR = (v) => CURRENCY + inr.format(Math.round(v || 0));
const hexA = (hex, a) => { const h = String(hex || "").replace("#", ""); if (h.length !== 6) return hex; const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16); return `rgba(${r},${g},${b},${a})`; };
const fmtK = (v) => { const n = Math.round(v||0); return n >= 100000 ? CURRENCY+(n/100000).toFixed(1)+"L" : CURRENCY+inr.format(n); };
const fmtPct = (v) => (isFinite(v) ? (v*100).toFixed(1) : "0.0") + "%";
const fmtNum = (v) => (Math.round((v||0)*10)/10).toLocaleString("en-IN");

const DEPT_COLORS = {
  "Design": "#2f6fed", "Marketing": "#1aa39a", "Development": "#0b4ea2", "Management": "#7d93ad",
};

/* task evaluation — daily target model with carry-forward */
function tasksOf(data, emp) { return (data.tasks || []).filter((t) => t.assignee === emp); }
function evalTaskDay(data, emp, date, settings, empObj) {
  const mine = tasksOf(data, emp).filter(taskCounts); // pending/rejected tasks don't count until approved
  const normals = mine.filter((t) => !isMulti(t));
  const multis = mine.filter((t) => isMulti(t));
  const workedOn = (t) => Array.isArray(t.workedDates) && t.workedDates.includes(date);

  const dueN = normals.filter((t) => t.due === date);
  const doneN = dueN.filter((t) => t.status === "Done");
  // carry-forward = anything not finished that's rolling over: overdue tasks, plus today's tasks that are still "In Progress" (started but not completed)
  const carryN = normals.filter((t) => t.status !== "Done" && t.status !== "Blocked" && t.due && (t.due < date || (t.due === date && t.status === "In Progress")));

  const activeM = multis.filter((t) => t.status !== "Done" && t.status !== "Blocked" && (!t.createdAt || t.createdAt <= date));
  const multiToday = activeM.filter((t) => !t.due || date <= t.due);     // within deadline → shows as today's work
  const multiOverdue = activeM.filter((t) => t.due && date > t.due);     // past deadline → overdue
  const multiWorked = multis.filter(workedOn);                          // worked on this date → counts as a task-day done

  const blocked = mine.filter((t) => t.status === "Blocked" && (!t.due || t.due <= date));
  // a carry-forward (overdue) normal task completed on this date counts as work done that day
  const carryDoneToday = normals.filter((t) => t.status === "Done" && t.due && t.due < date && (t.doneAt || "") === date);
  const target = targetOfEmp(empObj, settings);
  const done = doneN.length + multiWorked.length + carryDoneToday.length;
  const dueTasks = [...dueN, ...multiToday];
  const carryTasks = [...carryN, ...multiOverdue];
  const openToday = dueTasks.filter((t) => (isMulti(t) ? !workedOn(t) : (t.status !== "Done" && t.status !== "Blocked"))).length;
  return {
    name: emp, target, due: dueTasks.length, done, openToday,
    carry: carryTasks.length, blocked: blocked.length,
    noWork: dueTasks.length === 0 && carryTasks.length === 0 && done === 0 && blocked.length === 0,
    achievement: target > 0 ? Math.min(done / target, 1) : (done > 0 ? 1 : 0),
    met: target > 0 && done >= target, extra: Math.max(done - target, 0),
    dueTasks, carryTasks,
  };
}
function evalTasks(data, date, settings) {
  return data.employees.filter((e) => isEmpActive(e)).map((e) => ({ dept: e.dept, ...evalTaskDay(data, e.name, date, settings, e) }));
}


/* ------------------------------------------------------------------ */
/*  ENGINE — derives every analytic from raw tables                    */
/* ------------------------------------------------------------------ */
function compute(d) {
  CURRENCY = (d.settings && d.settings.currency) || "₹";
  const S = d.settings;
  const cur = S.currentMonth;
  const ym = labelToYm(cur);
  const delD = Object.fromEntries((d.deliverables || []).map((x) => [x.name, x.dept]));
  const active = d.employees.filter((e) => isEmpActive(e));
  const incAttE = (e) => e.countAttendance !== false;
  const incPerfE = (e) => (e.countPerformance != null ? !!e.countPerformance : e.access !== "admin");
  const incCapE = (e) => (e.countCapacity != null ? !!e.countCapacity : e.access !== "admin");
  const incSalE = (e) => e.countSalary !== false;
  const salCount = {}; active.forEach((e) => (salCount[e.name] = incSalE(e)));
  const actAtt = active.filter(incAttE);
  const actPerf = active.filter(incPerfE);
  const actCap = active.filter(incCapE);
  const perfNames = new Set(actPerf.map((e) => e.name));
  const tasks = (d.tasks || []).filter(taskCounts); // pending/rejected tasks excluded from monthly analytics & reports
  const todayD = todayISO();
  const inMonth = (t) => ymOf(t.due) === ym;

  // working-day progress through the current month (weekends + holidays excluded, configurable)
  const monthStart = ym + "-01";
  let totalWD = 0, elapsedWD = 0, _c = monthStart, _g = 0;
  const elapsedWDdates = [];
  while (ymOf(_c) === ym && _g < 40) { if (isWorkingDay(_c, S)) { totalWD++; if (_c <= todayD) { elapsedWD++; elapsedWDdates.push(_c); } } _c = addDays(_c, 1); _g++; }
  const monthFrac = totalWD > 0 ? elapsedWD / totalWD : 0;
  const wd = totalWD || 22; // total monthly working days = calendar days minus weekends & holidays

  // attendance: a person's capacity is prorated by days actually present (absences subtracted)
  const attendance = d.attendance || [];
  const attMap = {}; attendance.forEach((r) => { (attMap[r.employee] = attMap[r.employee] || {})[r.date] = r; });
  const effWD = {}; active.forEach((e) => {
    let absentEquiv = 0;
    elapsedWDdates.forEach((dt) => { absentEquiv += (1 - attValue(attMap[e.name] && attMap[e.name][dt])); });
    effWD[e.name] = Math.max(0, wd - absentEquiv);
  });

  const targets = {}; active.forEach((e) => (targets[e.name] = targetOfEmp(e, S)));
  const costPerTask = {}; active.forEach((e) => { const cap = targets[e.name] * wd; costPerTask[e.name] = (incSalE(e) && cap > 0) ? (+e.salary || 0) / cap : 0; });

  const agg = {}; active.forEach((e) => (agg[e.name] = { assigned: 0, done: 0, onTime: 0, carryNow: 0 }));
  tasks.forEach((t) => {
    const a = agg[t.assignee]; if (!a) return;
    if (isMulti(t)) {
      const workedM = (t.workedDates || []).filter((x) => ymOf(x) === ym).length;
      a.done += workedM;
      a.assigned += multiReservedInMonth(t, ym, todayD, S);
      const overdue = t.due && todayD > t.due && t.status !== "Done";
      a.onTime += overdue ? 0 : workedM;
      if (t.due && t.due < todayD && t.status !== "Done" && t.status !== "Blocked") a.carryNow++;
    } else {
      if (inMonth(t)) { a.assigned++; if (t.status === "Done") { a.done++; if (!t.doneAt || t.doneAt <= t.due) a.onTime++; } }
      if (t.due && t.due < todayD && t.status !== "Done" && t.status !== "Blocked") a.carryNow++;
    }
  });

  const utilStatus = (u) => (u >= (S.redT || 0.95) ? "red" : u >= (S.greenT || 0.8) ? "yellow" : "green");

  const capRows = actCap.map((e) => {
    const target = targets[e.name], cap = target * effWD[e.name], a = agg[e.name];
    const booked = cap > 0 ? a.assigned / cap : 0;
    const utilizedActual = cap > 0 ? a.done / cap : 0;
    const runRateDone = elapsedWD > 0 ? (a.done / elapsedWD) * totalWD : 0;
    const projectedDone = Math.max(a.done, monthFrac * runRateDone + (1 - monthFrac) * a.assigned);
    const utilizedProjected = cap > 0 ? projectedDone / cap : 0;
    return { name: e.name, dept: e.dept, target, capacity: cap, effWD: effWD[e.name], assigned: a.assigned, done: a.done, free: Math.max(cap - a.assigned, 0),
      util: booked, booked, utilizedActual, projectedDone, utilizedProjected, status: utilStatus(booked) };
  });
  const perfRows = actPerf.map((e) => {
    const target = targets[e.name], cap = target * effWD[e.name], a = agg[e.name];
    return { name: e.name, dept: e.dept, target, capacity: cap, effWD: effWD[e.name], assigned: a.assigned, done: a.done,
      completion: a.assigned ? a.done / a.assigned : 0, onTime: a.done ? a.onTime / a.done : 0,
      achievement: cap > 0 ? a.done / cap : 0, carry: a.carryNow, extra: Math.max(a.done - cap, 0) };
  });

  const attRows = actAtt.map((e) => {
    let present = 0, half = 0, wfh = 0, absent = 0, sick = 0, paid = 0, late = 0, missOut = 0, early = 0, lateMin = 0, earlyMin = 0;
    elapsedWDdates.forEach((dt) => {
      const r = attMap[e.name] && attMap[e.name][dt];
      if (!r || r.status === "absent") { absent++; if (r && r.tag === "sick") sick++; if (r && r.tag === "paid") paid++; }
      else if (r.status === "half") { half++; if (isLate(r, S)) late++; }
      else if (r.status === "wfh") { wfh++; if (isLate(r, S)) late++; }
      else { present++; if (isLate(r, S)) late++; }
      if (isLate(r, S)) lateMin += lateMins(r, S);
      if (isEarlyOut(r, S)) { early++; earlyMin += earlyMins(r, S); }
      if (isMissingOut(r, todayD)) missOut++;
    });
    const presentEquiv = present + wfh + 0.5 * half;
    const denom = elapsedWDdates.length;
    return { name: e.name, dept: e.dept, present, half, wfh, absent, sick, paid, late, early, lateMin, earlyMin, missOut, presentEquiv, workingDays: denom, presentPct: denom ? presentEquiv / denom : 0, effWD: effWD[e.name] };
  });

  const clientCost = {};
  const hoursPerDay = +(S.workingHoursPerDay) || 8;
  const empEffort = {}; // assignee -> { total, byClient }
  tasks.forEach((t) => {
    if (!t.client) return;
    let occ = 0;
    if (isMulti(t)) occ = (t.workedDates || []).filter((x) => ymOf(x) === ym).length;
    else if (inMonth(t) && t.status === "Done") occ = 1;
    if (!occ) return;
    const hrs = taskEffortHours(t, d.deliverables) * occ;
    const rec = empEffort[t.assignee] || (empEffort[t.assignee] = { total: 0, byClient: {} });
    rec.total += hrs; rec.byClient[t.client] = (rec.byClient[t.client] || 0) + hrs;
  });
  active.forEach((e) => {
    const rec = empEffort[e.name]; if (!rec || !incSalE(e)) return;
    const sal = +e.salary || 0;
    const denomH = Math.max(rec.total, wd * hoursPerDay); // under-utilized → remainder stays as overhead; over-logged → capped at salary
    const rate = denomH > 0 ? sal / denomH : 0;
    Object.keys(rec.byClient).forEach((cl) => { clientCost[cl] = (clientCost[cl] || 0) + rate * rec.byClient[cl]; });
  });

  const payrun = (d.payruns || []).find((p) => p.month === ym && (p.status === "approved" || p.status === "paid"));
  const payrunTotal = payrun ? payrun.rows.filter((r) => salCount[r.employee] !== false).reduce((s, r) => s + (+r.payable || 0), 0) : 0;
  const profileSalaries = active.filter(incSalE).reduce((s, e) => s + (+e.salary || 0), 0);
  const salaries = payrun ? payrunTotal : profileSalaries;
  const salarySource = payrun ? payrun.status : "profiles";
  const otherExp = (d.expenses || []).reduce((s, x) => s + (+x.amount || 0), 0);
  const totalExpenses = salaries + otherExp;
  const activeClients = d.clients.filter((c) => clientActiveInMonth(c, ym));
  const retainerRev = activeClients.reduce((s, c) => s + retainerAsOf(c, ym), 0);
  const otherRev = (d.otherRevenue || []).reduce((s, r) => s + (+r.amount || 0), 0);
  const totalRevenue = retainerRev + otherRev;
  const netProfit = totalRevenue - totalExpenses;
  const margin = totalRevenue ? netProfit / totalRevenue : 0;
  const totalDirect = activeClients.reduce((s, c) => s + (clientCost[c.name] || 0), 0);
  const overheadPool = Math.max(totalExpenses - totalDirect, 0);
  const overheadEach = activeClients.length ? overheadPool / activeClients.length : 0;
  const clientEffort = {};
  Object.keys(empEffort).forEach((a) => { const bc = empEffort[a].byClient; Object.keys(bc).forEach((cl) => { clientEffort[cl] = (clientEffort[cl] || 0) + bc[cl]; }); });
  const profRows = activeClients.map((c) => {
    const rc = clientCost[c.name] || 0;
    const oh = overheadEach;
    const rev = retainerAsOf(c, ym);
    const profit = rev - rc - oh;
    return { name: c.name, revenue: rev, resCost: rc, overhead: oh, profit, margin: rev ? profit / rev : 0, hours: clientEffort[c.name] || 0 };
  });
  const sortedProf = [...profRows].sort((a, b) => b.profit - a.profit);
  const mostProfit = sortedProf[0]?.name || "—", leastProfit = sortedProf[sortedProf.length - 1]?.name || "—";

  const deptCap = {}, deptAssigned = {}, deptDone = {}, deptSalary = {}, deptCommit = {}, deptHead = {};
  d.departments.forEach((x) => { deptCap[x] = 0; deptAssigned[x] = 0; deptDone[x] = 0; deptSalary[x] = 0; deptCommit[x] = 0; deptHead[x] = 0; });
  active.forEach((e) => { if (incSalE(e)) deptSalary[e.dept] += (+e.salary || 0); });
  actCap.forEach((e) => { deptCap[e.dept] += targets[e.name] * effWD[e.name]; deptAssigned[e.dept] += agg[e.name].assigned; deptDone[e.dept] += agg[e.name].done; deptHead[e.dept] = (deptHead[e.dept] || 0) + 1; });
  let totalCommitted = 0;
  (d.commitments || []).forEach((c) => { const dep = delD[c.deliverable]; const q = +c.qty || 0; if (dep != null && deptCommit[dep] != null) deptCommit[dep] += q; totalCommitted += q; });
  const deptRows = d.departments.map((x) => {
    const rev = totalCommitted ? (deptCommit[x] / totalCommitted) * totalRevenue : 0;
    const util = deptCap[x] > 0 ? deptAssigned[x] / deptCap[x] : 0;
    return { dept: x, revenue: rev, salary: deptSalary[x], assigned: deptAssigned[x], done: deptDone[x], cap: deptCap[x], head: deptHead[x], util, profit: rev - deptSalary[x] };
  });

  const totalCap = actCap.reduce((s, e) => s + targets[e.name] * effWD[e.name], 0);
  const totalAssigned = actCap.reduce((s, e) => s + agg[e.name].assigned, 0);
  const totalDone = actCap.reduce((s, e) => s + agg[e.name].done, 0);
  const overallUtil = totalCap ? totalAssigned / totalCap : 0;
  const free = Math.max(totalCap - totalAssigned, 0);
  const loadedEmp = [...capRows].sort((a, b) => b.util - a.util)[0]?.name || "—";
  const loadedDept = [...deptRows].filter((r) => r.cap > 0).sort((a, b) => b.util - a.util)[0]?.dept || "—";

  const taskRows = evalTasks(d, todayD, S).filter((r) => perfNames.has(r.name));
  const taskTeam = { date: todayD,
    target: taskRows.reduce((s, r) => s + r.target, 0), done: taskRows.reduce((s, r) => s + r.done, 0),
    open: taskRows.reduce((s, r) => s + r.openToday, 0), carry: taskRows.reduce((s, r) => s + r.carry, 0),
    blocked: taskRows.reduce((s, r) => s + r.blocked, 0), extra: taskRows.reduce((s, r) => s + r.extra, 0),
    metCount: taskRows.filter((r) => r.met).length, people: taskRows.length };
  taskTeam.achievement = taskTeam.target > 0 ? Math.min(taskTeam.done / taskTeam.target, 1) : 0;
  const topPerf = [...perfRows].sort((a, b) => b.done - a.done)[0];
  const taskLeader = topPerf && topPerf.done > 0 ? topPerf.name : "—";

  const trend = [...(d.trend || []), { month: cur, revenue: totalRevenue, expenses: totalExpenses }].map((t) => ({ ...t, profit: t.revenue - t.expenses }));

  return { capRows, perfRows, profRows, deptRows, trend, costPerTask, targets, wd, ym,
    salaries, otherExp, totalExpenses, retainerRev, otherRev, totalRevenue, netProfit, margin,
    salarySource, payrunTotal, profileSalaries,
    overheadPool, mostProfit, leastProfit, overallUtil, free, totalCap, totalAssigned, totalDone,
    loadedEmp, loadedDept, activeClientCount: activeClients.length, activeEmpCount: active.length,
    monthProgress: { elapsedWD, totalWD, frac: monthFrac },
    attRows, attMap, elapsedWDdates,
    taskRows, taskTeam, taskLeader, delD, totalCommitted, deptCommit };
}

/* ------------------------------------------------------------------ */
/*  SMALL UI PRIMITIVES                                                */
/* ------------------------------------------------------------------ */
const STATUS_STYLE = {
  green:  { bg: "#e7f3ec", fg: "#1f6f43", label: "Healthy" },
  yellow: { bg: "#fbf0db", fg: "#9a6510", label: "Tight" },
  red:    { bg: "#f8e3de", fg: "#a8392180", label: "Overloaded" },
  nodata: { bg: "#eee9e2", fg: "#8a7a6a", label: "No Data" },
};
function StatusPill({ s }) {
  const m = { green: ["#e7f3ec","#1f6f43","Healthy"], yellow: ["#fbf0db","#9a6510","Tight"],
    red: ["#f8e3de","#b03a21","Overloaded"], nodata: ["#ece7df","#8a7a6a","No Data"] }[s] || ["#ece7df","#8a7a6a","—"];
  return <span className="bk-pill" style={{ background: m[0], color: m[1] }}><span className="bk-dot" style={{ background: m[1] }} />{m[2]}</span>;
}
function Bar({ value, max, color }) {
  const pct = Math.min(100, Math.max(0, (value/(max||1))*100));
  return <div className="bk-bar"><div className="bk-bar-fill" style={{ width: pct + "%", background: color }} /></div>;
}
function StatCard({ label, value, sub, accent, big, grad }) {
  const gc = grad === true ? (accent || "#1f6feb") : grad;
  const style = gc ? { background: `linear-gradient(135deg, ${hexA(gc, 0.15)}, ${hexA(gc, 0.03)})`, borderColor: hexA(gc, 0.26) } : undefined;
  return (
    <div className={"bk-card bk-stat" + (big ? " bk-stat-big" : "") + (gc ? " bk-stat-grad" : "")} style={style}>
      <div className="bk-stat-label">{label}</div>
      <div className="bk-stat-value" style={accent ? { color: accent } : undefined}>{value}</div>
      {sub && <div className="bk-stat-sub">{sub}</div>}
    </div>
  );
}
const card = (title, extra, children) => (
  <div className="bk-card bk-panel">
    {title && <div className="bk-panel-head"><h3>{title}</h3>{extra}</div>}
    {children}
  </div>
);

/* Editable spreadsheet-style table */
function DataTable({ rows, columns, onCell, onAdd, onDelete, blank, searchable = true }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState({ key: null, dir: 1 });
  let view = rows.map((row, i) => ({ row, i }));
  if (q.trim()) { const t = q.toLowerCase(); view = view.filter(({ row }) => columns.some((c) => String(row[c.key] ?? (c.render ? c.render(row) : "")).toLowerCase().includes(t))); }
  if (sort.key) {
    const col = columns.find((c) => c.key === sort.key); const num = col && col.type === "number";
    view = [...view].sort((a, b) => { let x = a.row[sort.key], y = b.row[sort.key]; if (num) return ((+x || 0) - (+y || 0)) * sort.dir; x = String(x ?? "").toLowerCase(); y = String(y ?? "").toLowerCase(); return x < y ? -sort.dir : x > y ? sort.dir : 0; });
  }
  const toggleSort = (c) => { if (c.type === "readonly") return; setSort((s) => (s.key !== c.key ? { key: c.key, dir: 1 } : s.dir === 1 ? { key: c.key, dir: -1 } : { key: null, dir: 1 })); };
  const arrow = (k) => (sort.key === k ? (sort.dir === 1 ? " ▲" : " ▼") : "");
  return (
    <div className="bk-card bk-tablewrap">
      {searchable && (
        <div className="bk-tabletools">
          <div className="bk-search"><input value={q} placeholder="Search…" onChange={(e) => setQ(e.target.value)} />{q && <button onClick={() => setQ("")}><X size={13} /></button>}</div>
          <span className="bk-count">{view.length} of {rows.length}</span>
        </div>
      )}
      <table className="bk-table">
        <thead>
          <tr>{columns.map((c) => <th key={c.key} style={{ width: c.w }} className={c.type !== "readonly" ? "bk-sortable" : ""} onClick={() => toggleSort(c)}>{c.label}{arrow(c.key)}</th>)}<th style={{ width: 44 }}></th></tr>
        </thead>
        <tbody>
          {view.map(({ row, i }) => (
            <tr key={i}>
              {columns.map((c) => (
                <td key={c.key} className={c.type === "readonly" ? "bk-ro" : ""}>
                  {c.type === "select" ? (
                    <select value={row[c.key] ?? ""} onChange={(e) => onCell(i, c.key, e.target.value)}>
                      {c.optional && <option value="">{c.blankLabel || "—"}</option>}
                      {(c.options || []).map((o) => { const v = typeof o === "object" ? o.value : o; const l = typeof o === "object" ? o.label : o; return <option key={v} value={v}>{l}</option>; })}
                    </select>
                  ) : c.type === "readonly" ? (
                    <span>{c.render ? c.render(row) : row[c.key]}</span>
                  ) : (
                    <input type={c.type === "number" ? "number" : "text"} value={row[c.key] ?? ""}
                      onChange={(e) => onCell(i, c.key, c.type === "number" ? (e.target.value === "" ? "" : +e.target.value) : e.target.value)} />
                  )}
                </td>
              ))}
              <td className="bk-actcell"><button className="bk-icon-btn" title="Delete row" onClick={() => onDelete(i)}><Trash2 size={15} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {view.length === 0 && <div className="bk-empty">No rows match "{q}".</div>}
      <button className="bk-add" onClick={() => onAdd(clone(blank))}><Plus size={15} /> Add row</button>
    </div>
  );
}

/* sortable header for read-only analytic tables */
function SortTh({ label, k, sort, setSort, align, w }) {
  const active = sort.key === k;
  return <th style={{ width: w }} className={"bk-sortable" + (align === "r" ? " r" : "")} onClick={() => setSort((s) => (s.key !== k ? { key: k, dir: -1 } : s.dir === -1 ? { key: k, dir: 1 } : { key: null, dir: -1 }))}>{label}{active ? (sort.dir === 1 ? " ▲" : " ▼") : ""}</th>;
}
function applySort(rows, sort, numeric = true) {
  if (!sort.key) return rows;
  return [...rows].sort((a, b) => { let x = a[sort.key], y = b[sort.key]; if (numeric && typeof x !== "string") return ((+x || 0) - (+y || 0)) * sort.dir; x = String(x ?? "").toLowerCase(); y = String(y ?? "").toLowerCase(); return x < y ? -sort.dir : x > y ? sort.dir : 0; });
}
function Filters({ children }) { return <div className="bk-filters">{children}</div>; }

const TIP = {
  contentStyle: { background: "#0b2545", border: "none", borderRadius: 10, color: "#eaf1fb", fontSize: 12, fontFamily: "var(--mono)" },
  labelStyle: { color: "#7fb0f0" }, cursor: { fill: "rgba(31,111,235,.08)" },
};

/* ------------------------------------------------------------------ */
/*  MAIN APP                                                           */
/* ------------------------------------------------------------------ */
const STAFF_NAV = [
  { group: "Overview", items: [["dashboard", "Dashboard", LayoutDashboard], ["tasks", "Tasks & Targets", ListChecks], ["approvals", "Approvals", ClipboardCheck], ["report", "Daily Report", CalendarCheck], ["attendance", "Attendance", CalendarClock]] },
  { group: "Analytics", collapsible: true, items: [
    ["trends", "Trends", Activity], ["capacity", "Capacity", Gauge], ["performance", "Performance", Target], ["profit", "Profitability", TrendingUp], ["dept", "Departments", Building2],
  ]},
  { group: "Manage", items: [["employees", "Team", Users], ["hiring", "Hiring Simulator", Sparkles], ["payroll", "Payroll", IndianRupee], ["settings", "Settings", SettingsIcon]] },
  { group: "Help", items: [["guide", "Guide", BookOpen]] },
];
const EMP_NAV = [
  { group: "Workspace", items: [
    ["myhome", "Overview", LayoutDashboard], ["mytasks", "Today's Tasks", ListChecks],
    ["myday", "Planner", CalendarCheck], ["myattendance", "My Attendance", CalendarClock],
    ["myreport", "Daily Report", ClipboardCheck], ["mywork", "Performance", Gauge],
  ]},
];
// which app-wide module governs each personal workspace page (myhome is always available)
const EMP_MODULE = { mytasks: "tasks", myday: "tasks", myattendance: "attendance", myreport: "report", mywork: "performance" };

const TITLES = {
  dashboard: "Agency Overview", tasks: "Tasks & Targets", report: "Daily Report", attendance: "Attendance",
  approvals: "Approvals",
  activity: "Activity Log",
  trends: "Trends & History",
  guide: "Guide & Documentation",
  users: "Users, Roles & Permissions", clients: "Clients & Commitments", employees: "Team",
  deliverables: "Deliverable Library", capacity: "Capacity Planning", performance: "Performance",
  profit: "Client Profitability", dept: "Department Analysis", hiring: "Hiring Simulator",
  finances: "Finances", payroll: "Payroll", settings: "Global Settings",
  myhome: "My Overview", mytasks: "Today's Tasks", myday: "Planner", myattendance: "My Attendance", myreport: "Daily Report", mywork: "My Performance",
};

const filterNav = (groups, perms) => groups
  .map((g) => ({ group: g.group, collapsible: g.collapsible, items: g.items.filter((it) => perms.includes(it[0])) }))
  .filter((g) => g.items.length);

export default function App() {
  const [data, setData] = useState(null);
  const [user, setUser] = useState(null);   // { name, role:'admin'|'manager'|'member', dept, perms, isOwner }
  const [view, setView] = useState("dashboard");
  const [saved, setSaved] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [workMode, setWorkMode] = useState("workspace");
  const [settingsTab, setSettingsTab] = useState("general");
  const [completeAsk, setCompleteAsk] = useState(null); // task pending completion (needs output link) — declared before any early return
  const [transferAsk, setTransferAsk] = useState(null); // task pending a transfer-target pick
  const [toasts, setToasts] = useState([]); // transient success messages
  const [openGroups, setOpenGroups] = useState({}); // collapsible sidebar groups
  const [profileOpen, setProfileOpen] = useState(false); // my-profile dialog
  const goSettings = (t) => { setSettingsTab(t || "general"); setView("settings"); setNavOpen(false); };

  useEffect(() => {
    let done = false;
    (async () => {
      try {
        if (window.storage) {
          const r = await window.storage.get(STORAGE_KEY, true);
          if (r && r.value) { setData(withDefaults(JSON.parse(r.value))); done = true; }
        }
      } catch (e) { /* fall through to seed */ }
      if (!done) setData(withDefaults(clone(SEED)));
    })();
  }, []);

  useEffect(() => {
    if (!data) return;
    (async () => {
      try {
        if (window.storage) { await window.storage.set(STORAGE_KEY, JSON.stringify(data), true); setSaved(true); setTimeout(() => setSaved(false), 1200); }
      } catch (e) { /* in-memory only */ }
    })();
  }, [data]);

  // --- Supabase auth bridge: when a verified identity is injected by AuthGate, sign in without the PIN screen ---
  useEffect(() => {
    if (user || !data) return;
    const au = typeof window !== "undefined" ? window.__BK_AUTH_USER__ : null;
    if (!au) return;
    const emp = (data.employees || []).find((e) => e.name === au.name);
    if (au.isOwner) {
      setUser({ name: au.name || "Owner", role: "admin", dept: "Management", perms: ALL_PERMS.slice(), isOwner: true });
      setView("dashboard");
    } else {
      const role = au.access || (emp && emp.access) || "member";
      setUser({ name: (emp && emp.name) || au.name || au.email, role, dept: (emp && emp.dept) || au.dept || (data.departments || [])[0], perms: (emp && emp.perms && emp.perms.length) ? emp.perms : (ROLE_PRESETS[role] ? ROLE_PRESETS[role].slice() : []), isOwner: false });
      setView("myhome");
    }
  }, [user, data]);

  const M = useMemo(() => (data ? compute(data) : null), [data]);

  const LOCK_TIERS = [30, 60, 120, 300, 900]; // seconds: 30s, 1m, 2m, 5m, 15m
  const recordLoginFail = (info) => setData((d) => {
    const sec = d.security || { log: [], streak: 0, lockUntil: 0 };
    const streak = (sec.streak || 0) + 1;
    const log = [{ t: Date.now(), ok: false, ...info }, ...(sec.log || [])].slice(0, 60);
    let lockUntil = sec.lockUntil || 0;
    if (streak >= 5) { const over = Math.min(streak - 5, LOCK_TIERS.length - 1); lockUntil = Date.now() + LOCK_TIERS[over] * 1000; }
    return { ...d, security: { log, streak, lockUntil } };
  });
  const recordLoginSuccess = (info) => setData((d) => {
    const sec = d.security || { log: [] };
    const log = [{ t: Date.now(), ok: true, ...info }, ...(sec.log || [])].slice(0, 60);
    return { ...d, security: { log, streak: 0, lockUntil: 0 } };
  });

  if (!data || !M) return <div className="bk-loading"><style>{CSS}</style>Loading Brand Katha…</div>;
  if (!user) return <Login data={data} recordFail={recordLoginFail} recordSuccess={recordLoginSuccess} onLogin={(u) => {
    setUser(u);
    setView(u.isOwner ? "dashboard" : "myhome");
    if (!u.isOwner) setData((d) => ({ ...d, employees: d.employees.map((e) => (e.name === u.name ? { ...e, lastLogin: nowStamp() } : e)) }));
  }} />;

  const onCell = (key) => (i, field, val) => setData((d) => { const arr = [...d[key]]; arr[i] = { ...arr[i], [field]: val }; return { ...d, [key]: arr }; });
  const onAdd = (key) => (b) => setData((d) => ({ ...d, [key]: [...d[key], b] }));
  const onDelete = (key) => (i) => setData((d) => ({ ...d, [key]: d[key].filter((_, x) => x !== i) }));
  const setSetting = (f, v) => setData((d) => ({ ...d, settings: { ...d.settings, [f]: v } }));
  const reset = () => { if (confirm("Reset all data back to the sample agency? Everyone's tasks and entries will be lost.")) setData(withDefaults(clone(SEED))); };

  const submitReport = (rep) => setData((d) => ({ ...d, reports: [...(d.reports || []).filter((r) => !(r.employee === rep.employee && r.date === rep.date)), rep], activity: pushLog(d, logEntry(user, "report_submit", "Daily report · " + prettyDate(rep.date), `${rep.done}/${rep.target} · ${(rep.taskIds || []).length} ${(rep.taskIds || []).length === 1 ? "task" : "tasks"}${rep.status === "pending" ? " · awaiting approval" : ""}`, { type: "report", id: rep.id })) }));
  const requestReportEdit = (id, fields) => setData((d) => {
    const editNeeded = needRepEdit(d.settings, user);
    const reports = (d.reports || []).map((r) => {
      if (r.id !== id) return r;
      if (!editNeeded) return { ...r, taskIds: fields.taskIds !== undefined ? fields.taskIds : r.taskIds, note: fields.note !== undefined ? fields.note : r.note, editReq: null, status: "submitted", submittedAt: nowStamp() };
      return { ...r, editReq: { taskIds: fields.taskIds, note: fields.note, by: user.name, at: nowStamp(), status: "pending" } };
    });
    const r = reports.find((x) => x.id === id);
    const action = editNeeded ? "report_edit_request" : "report_submit";
    const detail = editNeeded ? `${(fields.taskIds || []).length} ${(fields.taskIds || []).length === 1 ? "task" : "tasks"}` : "report updated";
    return { ...d, reports, activity: pushLog(d, logEntry(user, action, "Daily report · " + (r ? prettyDate(r.date) : ""), detail, { type: "report", id })) };
  });
  const approveReportEdit = (id) => setData((d) => {
    const reports = (d.reports || []).map((r) => { if (r.id !== id || !r.editReq) return r; const f = r.editReq; return { ...r, taskIds: f.taskIds !== undefined ? f.taskIds : r.taskIds, note: f.note !== undefined ? f.note : r.note, editReq: null, status: "submitted", submittedAt: nowStamp() }; });
    const r = reports.find((x) => x.id === id);
    return { ...d, reports, activity: pushLog(d, logEntry(user, "report_edit_approve", "Daily report · " + (r ? prettyDate(r.date) : ""), `${(r && r.taskIds ? r.taskIds.length : 0)} ${(r && r.taskIds && r.taskIds.length === 1) ? "task" : "tasks"}`, { type: "report", id })) };
  });
  const rejectReportEdit = (id, reason) => setData((d) => {
    const reports = (d.reports || []).map((r) => (r.id === id && r.editReq ? { ...r, editReq: { ...r.editReq, status: "rejected", reason: reason || "" } } : r));
    const r = reports.find((x) => x.id === id);
    return { ...d, reports, activity: pushLog(d, logEntry(user, "report_edit_reject", "Daily report · " + (r ? prettyDate(r.date) : ""), reason || "", { type: "report", id })) };
  });
  const approveReportInitial = (id) => setData((d) => {
    const reports = (d.reports || []).map((r) => (r.id === id && r.status === "pending" ? { ...r, status: "submitted", submittedAt: nowStamp() } : r));
    const r = reports.find((x) => x.id === id);
    return { ...d, reports, activity: pushLog(d, logEntry(user, "report_edit_approve", "Daily report · " + (r ? prettyDate(r.date) : ""), "report approved", { type: "report", id })) };
  });
  const rejectReportInitial = (id, reason) => setData((d) => {
    const reports = (d.reports || []).map((r) => (r.id === id && r.status === "pending" ? { ...r, status: "rejected", statusReason: reason || "" } : r));
    const r = reports.find((x) => x.id === id);
    return { ...d, reports, activity: pushLog(d, logEntry(user, "report_edit_reject", "Daily report · " + (r ? prettyDate(r.date) : ""), reason || "", { type: "report", id })) };
  });
  const resendReport = (id) => setData((d) => {
    const reports = (d.reports || []).map((r) => {
      if (r.id !== id) return r;
      if (r.editReq && r.editReq.status === "rejected") return { ...r, editReq: { ...r.editReq, status: "pending", at: nowStamp(), reason: "" } };
      if (r.status === "rejected") return { ...r, status: "pending", statusReason: "", submittedAt: nowStamp() };
      return r;
    });
    const r = reports.find((x) => x.id === id);
    return { ...d, reports, activity: pushLog(d, logEntry(user, "report_edit_request", "Daily report · " + (r ? prettyDate(r.date) : ""), "re-sent for approval after discussion", { type: "report", id })) };
  });
  const dismissReportEdit = (id) => setData((d) => {
    const rr = (d.reports || []).find((r) => r.id === id);
    if (rr && rr.status === "rejected" && !(rr.editReq && rr.editReq.status === "rejected")) {
      return { ...d, reports: (d.reports || []).filter((r) => r.id !== id), activity: pushLog(d, logEntry(user, "report_edit_dismiss", "Daily report · " + prettyDate(rr.date), "withdrew a declined report", { type: "report", id })) };
    }
    return { ...d, reports: (d.reports || []).map((r) => (r.id === id && r.editReq && r.editReq.status === "rejected") ? { ...r, editReq: null } : r), activity: pushLog(d, logEntry(user, "report_edit_dismiss", "Daily report · " + (rr ? prettyDate(rr.date) : ""), "closed a declined change", { type: "report", id })) };
  });
  const delReport = (id) => setData((d) => ({ ...d, reports: (d.reports || []).filter((r) => r.id !== id) }));
  const createPayrun = (month) => setData((d) => {
    if ((d.payruns || []).some((p) => p.month === month)) return d;
    const rows = d.employees.filter((e) => empEmployedInMonth(e, month)).map((e) => buildPayrunRow(e, d.settings, month));
    return { ...d, payruns: [...(d.payruns || []), { id: uid(), month, status: "draft", createdAt: nowStamp(), createdBy: user.name, approvedAt: "", approvedBy: "", paidAt: "", paidBy: "", rows, log: [{ at: nowStamp(), by: user.name, action: "create", detail: `Created the ${monthOf(month)} payrun (${rows.length} on payroll)` }] }] };
  });
  const syncPayrun = (id) => setData((d) => ({ ...d, payruns: (d.payruns || []).map((p) => {
    if (p.id !== id) return p;
    const existing = Object.fromEntries(p.rows.map((r) => [r.employee, r]));
    const rows = d.employees.filter((e) => empEmployedInMonth(e, p.month)).map((e) => existing[e.name] || buildPayrunRow(e, d.settings, p.month));
    return { ...p, rows };
  }) }));
  const logPay = (p, action, detail) => ({ ...p, log: [...(Array.isArray(p.log) ? p.log : []), { at: nowStamp(), by: user.name, action, detail }] });
  const updatePayrunRow = (id, employee, patch) => setData((d) => ({ ...d, payruns: (d.payruns || []).map((p) => { if (p.id !== id) return p; const np = { ...p, rows: p.rows.map((r) => (r.employee === employee ? { ...r, ...patch } : r)) }; if (patch.excluded === true) return logPay(np, "exclude", `Excluded ${employee}${patch.excludeReason ? " — " + patch.excludeReason : ""}`); if (patch.excluded === false) return logPay(np, "include", `Re-included ${employee}`); return np; }) }));
  const setPayrunStatus = (id, status) => setData((d) => ({ ...d, payruns: (d.payruns || []).map((p) => { if (p.id !== id) return p; const np = { ...p, status, approvedAt: status === "approved" && !p.approvedAt ? nowStamp() : p.approvedAt, approvedBy: status === "approved" && !p.approvedBy ? user.name : p.approvedBy, paidAt: status === "paid" && !p.paidAt ? nowStamp() : p.paidAt, paidBy: status === "paid" && !p.paidBy ? user.name : p.paidBy }; return logPay(np, status, status === "approved" ? "Approved the payrun" : status === "paid" ? "Closed the run as fully paid" : "Reopened the run to draft"); }) }));
  const togglePayrunPaid = (id, employee) => setData((d) => ({ ...d, payruns: (d.payruns || []).map((p) => { if (p.id !== id) return p; const r0 = p.rows.find((r) => r.employee === employee); const wasPaid = r0 && r0.paid; const np = { ...p, rows: p.rows.map((r) => (r.employee === employee ? { ...r, paid: !r.paid, paidDate: !r.paid ? (r.paidDate || todayISO()) : r.paidDate, paidBy: !r.paid ? user.name : r.paidBy } : r)) }; return logPay(np, "paid", `${wasPaid ? "Reverted" : "Marked"} ${employee} ${wasPaid ? "to unpaid" : "paid"}`); }) }));
  const setAllPayrunPaid = (id, val) => setData((d) => ({ ...d, payruns: (d.payruns || []).map((p) => { if (p.id !== id) return p; const np = { ...p, rows: p.rows.map((r) => (r.excluded ? r : { ...r, paid: val, paidDate: val ? (r.paidDate || todayISO()) : r.paidDate, paidBy: val ? user.name : r.paidBy })) }; return logPay(np, "paid", val ? "Marked everyone paid" : "Marked everyone unpaid"); }) }));
  const delPayrun = (id) => setData((d) => ({ ...d, payruns: (d.payruns || []).filter((p) => p.id !== id) }));

  const addTask = (t) => setData((d) => { const task = { id: uid(), status: "Open", priority: "Normal", type: "normal", workedDates: [], createdAt: todayISO(), createdBy: user.name, doneAt: "", ...t }; const entry = logEntry(user, "task_create", taskLabel(task), `${task.client || "No client"} · due ${task.due ? prettyDate(task.due) : "—"} · for ${task.assignee}`, task.id); return { ...d, tasks: [...d.tasks, task], activity: pushLog(d, entry) }; });
  const updateTask = (id, patch) => setData((d) => {
    const prev = d.tasks.find((x) => x.id === id);
    const tasks = d.tasks.map((t) => {
      if (t.id !== id) return t;
      const next = { ...t, ...patch };
      if (patch.status !== undefined) next.doneAt = patch.status === "Done" ? (t.doneAt || todayISO()) : "";
      return next;
    });
    let activity = d.activity || [];
    if (prev) {
      const LBL = { status: "Status", effort: "Effort", client: "Client", deliverable: "Deliverable", due: "Due", priority: "Priority", link: "Output link", quantity: "Qty", assignee: "Assignee" };
      const sv = (k, v) => k === "due" ? (v ? prettyDate(v) : "—") : (v === "" || v == null ? "—" : String(v));
      const parts = Object.keys(patch).filter((k) => LBL[k] && String(prev[k] ?? "") !== String(patch[k] ?? "")).map((k) => `${LBL[k]}: ${sv(k, prev[k])} → ${sv(k, patch[k])}`);
      if (parts.length) activity = pushLog(d, logEntry(user, "task_update", taskLabel(prev), parts.join(" · "), id));
    }
    return { ...d, tasks, activity };
  });
  // multi-day tasks: toggle a worked day; marking a day worked nudges status to In Progress
  const toggleWorkday = (id, date) => setData((d) => {
    const prev = d.tasks.find((x) => x.id === id);
    const tasks = d.tasks.map((t) => {
      if (t.id !== id) return t;
      const wd = Array.isArray(t.workedDates) ? t.workedDates : [];
      const has = wd.includes(date);
      const next = has ? wd.filter((x) => x !== date) : [...wd, date].sort();
      const status = t.status === "Done" || t.status === "Blocked" ? t.status : (next.length ? "In Progress" : "Open");
      return { ...t, workedDates: next, status };
    });
    let activity = d.activity || [];
    if (prev) { const has = (prev.workedDates || []).includes(date); activity = pushLog(d, logEntry(user, "task_worked", taskLabel(prev), (has ? "Unmarked" : "Marked") + ` worked · ${prettyDate(date)}`, id)); }
    return { ...d, tasks, activity };
  });
  const delTask = (id) => setData((d) => { const t = d.tasks.find((x) => x.id === id); const activity = t ? pushLog(d, logEntry(user, "task_delete", taskLabel(t), `${t.client || "No client"} · ${t.assignee}`, id)) : (d.activity || []); return { ...d, tasks: d.tasks.filter((t) => t.id !== id), activity }; });
  // Marking a task Done requires an output/proof link — enforced everywhere (workspace + console, any role)
  const finishComplete = (task, link) => {
    const otRec = (data.attendance || []).find((r) => r.employee === user.name && r.date === todayISO());
    const inOT = !!(otRec && otRec.otIn && !otRec.otOut);
    const patch = { status: "Done" };
    if (link != null) patch.link = link;
    if (inOT) { patch.overtime = true; patch.overtimeAt = nowStamp(); if (needsApproval(data.settings, user, "overtime")) patch.approval = "pending"; }
    updateTask(task.id, patch);
  };
  const requestComplete = (t) => { if (t && t.link && String(t.link).trim()) finishComplete(t, null); else setCompleteAsk(t); };
  const setTaskApproval = (id, status, reason) => setData((d) => { const t = d.tasks.find((x) => x.id === id); const tasks = d.tasks.map((x) => (x.id === id ? { ...x, approval: status, approvedBy: user.name, approvedAt: nowStamp(), rejectReason: status === "rejected" ? (reason || "") : "" } : x)); const activity = t ? pushLog(d, logEntry(user, status === "rejected" ? "approval_reject" : "approval_approve", taskLabel(t), `${t.assignee}${reason ? " · " + reason : ""}`, id)) : (d.activity || []); return { ...d, tasks, activity }; });
  // transfers: employees need approval (per Settings → Approvals); seniors move immediately
  const requestTransfer = (t) => setTransferAsk(t);
  const transferTask = (id, to) => { setTransferAsk(null); if (!to) return; setData((d) => { const t0 = d.tasks.find((x) => x.id === id); if (!t0 || t0.assignee === to) return d; const needs = needsApproval(d.settings, user, "transfer"); const tasks = d.tasks.map((t) => { if (t.id !== id || t.assignee === to) return t; if (needs) return { ...t, transfer: { from: t.assignee, to, by: user.name, at: nowStamp(), status: "pending" } }; return { ...t, assignee: to, transferredFrom: t.assignee, transferAt: nowStamp(), transfer: null }; }); const activity = pushLog(d, logEntry(user, needs ? "transfer_request" : "transfer_approve", taskLabel(t0), `${t0.assignee} → ${to}`, id)); return { ...d, tasks, activity }; }); };
  const approveTransfer = (id) => setData((d) => { const t = d.tasks.find((x) => x.id === id); const tasks = d.tasks.map((x) => ((x.id === id && x.transfer && x.transfer.status === "pending") ? { ...x, assignee: x.transfer.to, transferredFrom: x.assignee, transferAt: nowStamp(), transfer: { ...x.transfer, status: "approved", decidedBy: user.name, decidedAt: nowStamp() } } : x)); const activity = (t && t.transfer) ? pushLog(d, logEntry(user, "transfer_approve", taskLabel(t), `${t.transfer.from || t.assignee} → ${t.transfer.to}`, id)) : (d.activity || []); return { ...d, tasks, activity }; });
  const rejectTransfer = (id, reason) => setData((d) => { const t = d.tasks.find((x) => x.id === id); const tasks = d.tasks.map((x) => ((x.id === id && x.transfer && x.transfer.status === "pending") ? { ...x, transfer: { ...x.transfer, status: "rejected", reason: reason || "", decidedBy: user.name, decidedAt: nowStamp() } } : x)); const activity = (t && t.transfer) ? pushLog(d, logEntry(user, "transfer_reject", taskLabel(t), `${t.transfer.to}${reason ? " · " + reason : ""}`, id)) : (d.activity || []); return { ...d, tasks, activity }; });
  const requestTaskEdit = (id, fields) => { setData((d) => { const t = d.tasks.find((x) => x.id === id); const tasks = d.tasks.map((x) => x.id !== id ? x : { ...x, editReq: { fields, by: user.name, at: nowStamp(), status: "pending" } }); let activity = d.activity || []; if (t) { const LBL = { deliverable: "Deliverable", client: "Client", due: "Due", priority: "Priority" }; const sv = (k, v) => k === "due" ? (v ? prettyDate(v) : "—") : (v || "—"); const parts = Object.keys(fields).filter((k) => LBL[k] && String(t[k] ?? "") !== String(fields[k] ?? "")).map((k) => `${LBL[k]}: ${sv(k, t[k])} → ${sv(k, fields[k])}`); activity = pushLog(d, logEntry(user, "edit_request", taskLabel(t), parts.join(" · "), id)); } return { ...d, tasks, activity }; }); notify("Changes sent for approval"); };
  const approveEdit = (id) => setData((d) => { const t = d.tasks.find((x) => x.id === id); const tasks = d.tasks.map((x) => { if (x.id !== id || !x.editReq || x.editReq.status !== "pending") return x; return { ...x, ...x.editReq.fields, editReq: null }; }); const activity = (t && t.editReq) ? pushLog(d, logEntry(user, "edit_approve", taskLabel(t), `requested by ${t.editReq.by}`, id)) : (d.activity || []); return { ...d, tasks, activity }; });
  const rejectEdit = (id, reason) => setData((d) => { const t = d.tasks.find((x) => x.id === id); const tasks = d.tasks.map((x) => ((x.id === id && x.editReq && x.editReq.status === "pending") ? { ...x, editReq: { ...x.editReq, status: "rejected", reason: reason || "", decidedBy: user.name, decidedAt: nowStamp() } } : x)); const activity = (t && t.editReq) ? pushLog(d, logEntry(user, "edit_reject", taskLabel(t), `requested by ${t.editReq.by}${reason ? " · " + reason : ""}`, id)) : (d.activity || []); return { ...d, tasks, activity }; });
  const notify = (msg) => { const id = uid(); setToasts((ts) => [...ts, { id, msg }]); setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 2600); };
  const cloneTask = (t) => { addTask({ deliverable: t.deliverable, quantity: t.quantity || 1, assignee: t.assignee, client: t.client, due: t.due, priority: t.priority, type: t.type || "normal", deadline: t.deadline, extra: t.extra, ref: t.ref, notes: t.notes, effort: t.effort, status: "Open", workedDates: [], assignedAt: nowStamp() }); notify("Task cloned"); };
  const generateMonthly = (month) => {
    const ymStr = month || labelToYm(data.settings.currentMonth);
    const dim = daysInMonthYM(ymStr); const due = `${ymStr}-${pad2(dim)}`;
    const dmap = Object.fromEntries((data.deliverables || []).map((x) => [x.name, x.dept]));
    const rr = {}; const extra = [];
    data.clients.filter(isClientActive).forEach((c) => {
      (data.commitments || []).filter((cm) => cm.client === c.name).forEach((cm) => {
        const have = data.tasks.filter((t) => t.client === c.name && t.deliverable === cm.deliverable && ymOf(t.due) === ymStr && t.approval !== "rejected").length;
        const need = Math.max(0, (+cm.qty || 0) - have);
        const dept = dmap[cm.deliverable];
        const pool = data.employees.filter((e) => isEmpActive(e) && e.dept === dept);
        for (let k = 0; k < need; k++) { let assignee = ""; if (pool.length) { rr[dept] = rr[dept] || 0; assignee = pool[rr[dept] % pool.length].name; rr[dept]++; } extra.push({ id: uid(), deliverable: cm.deliverable, client: c.name, assignee, quantity: 1, due, priority: "Normal", type: "normal", status: "Open", workedDates: [], createdAt: nowStamp(), createdBy: user.name, auto: true }); }
      });
    });
    if (!extra.length) { notify("All commitments are already covered this month"); return; }
    setData((d) => ({ ...d, tasks: [...d.tasks, ...extra] }));
    notify(`Generated ${extra.length} task${extra.length > 1 ? "s" : ""} from commitments`);
  };
  const setMyAvatar = (dataUrl) => setData((d) => {
    if (user.isOwner) return { ...d, settings: { ...d.settings, ownerAvatar: dataUrl || "" } };
    const i = d.employees.findIndex((e) => e.name === user.name);
    if (i < 0) return d;
    const emp = [...d.employees]; emp[i] = { ...emp[i], avatar: dataUrl || "" };
    return { ...d, employees: emp };
  });
  const onPickAvatar = (e) => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160; const c = document.createElement("canvas"); c.width = size; c.height = size;
        const ctx = c.getContext("2d");
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale, h = img.height * scale;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        try { setMyAvatar(c.toDataURL("image/jpeg", 0.82)); notify("Profile picture updated"); }
        catch (err) { notify("Could not read that image"); }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const setTarget = (empName, val) => setData((d) => ({ ...d, employees: d.employees.map((e) => (e.name === empName ? { ...e, dailyTarget: val === "" ? "" : +val } : e)) }));

  // attendance: one record per employee per day; upsert/patch/remove
  const upsertAttendance = (employee, date, patch, act) => setData((d) => {
    const att = [...(d.attendance || [])];
    const i = att.findIndex((r) => r.employee === employee && r.date === date);
    if (i >= 0) att[i] = { ...att[i], ...patch, markedBy: user.name, markedAt: nowStamp() };
    else att.push({ id: uid(), employee, date, status: "present", inTime: "", outTime: "", hours: 0, tag: null, ...patch, markedBy: user.name, markedAt: nowStamp() });
    const activity = act ? pushLog(d, logEntry(user, "attendance", employee, `${act} · ${prettyDate(date)}`, "")) : (d.activity || []);
    return { ...d, attendance: att, activity };
  });
  const checkIn = (employee, date) => { const t = istDate(); upsertAttendance(employee, date, { status: "present", inTime: `${pad2(t.getHours())}:${pad2(t.getMinutes())}`, inStamp: Date.now() }, "Checked in"); };
  const checkOut = (employee, date) => setData((d) => {
    const att = [...(d.attendance || [])]; const i = att.findIndex((r) => r.employee === employee && r.date === date);
    const t = istDate(); const out = `${pad2(t.getHours())}:${pad2(t.getMinutes())}`;
    if (i >= 0) { const r = att[i]; att[i] = { ...r, outTime: out, hours: +hoursBetween(r.inTime, out).toFixed(2), markedBy: user.name, markedAt: nowStamp() }; }
    const activity = i >= 0 ? pushLog(d, logEntry(user, "attendance", employee, `Checked out · ${prettyDate(date)}`, "")) : (d.activity || []);
    return { ...d, attendance: att, activity };
  });
  const setAttStatus = (employee, date, status) => upsertAttendance(employee, date, { status, tag: status === "absent" ? null : undefined }, `Marked ${status}`);
  const setAttTag = (employee, date, tag) => upsertAttendance(employee, date, { status: "absent", inTime: "", outTime: "", hours: 0, tag }, `Marked absent (${tag})`);
  const setAttTimes = (employee, date, field, val) => setData((d) => {
    const att = [...(d.attendance || [])]; const i = att.findIndex((r) => r.employee === employee && r.date === date);
    if (i < 0) { att.push({ id: uid(), employee, date, status: "present", inTime: "", outTime: "", hours: 0, tag: null, [field]: val, markedBy: user.name, markedAt: nowStamp() }); }
    else { const r = { ...att[i], [field]: val }; r.hours = +hoursBetween(r.inTime, r.outTime).toFixed(2); r.markedBy = user.name; r.markedAt = nowStamp(); att[i] = r; }
    const activity = pushLog(d, logEntry(user, "attendance", employee, `Set ${field === "inTime" ? "check-in" : "check-out"} ${val || "—"} · ${prettyDate(date)}`, ""));
    return { ...d, attendance: att, activity };
  });
  const clearAttendance = (employee, date) => setData((d) => { const had = (d.attendance || []).some((r) => r.employee === employee && r.date === date); const activity = had ? pushLog(d, logEntry(user, "attendance", employee, `Cleared day · ${prettyDate(date)}`, "")) : (d.activity || []); return { ...d, attendance: (d.attendance || []).filter((r) => !(r.employee === employee && r.date === date)), activity }; });
  // employee fixes a forgotten checkout with a required note
  const resolveCheckout = (employee, date, outTime, note) => setData((d) => {
    const att = [...(d.attendance || [])]; const i = att.findIndex((r) => r.employee === employee && r.date === date);
    if (i < 0 || !outTime) return d;
    const r = att[i];
    att[i] = { ...r, outTime, hours: +hoursBetween(r.inTime, outTime).toFixed(2), note: note || "", resolved: true, markedBy: employee, markedAt: nowStamp() };
    return { ...d, attendance: att };
  });
  // overtime: only after official checkout time or once already checked out; work done counts that same day (and may need approval)
  const overtimeCheckIn = (employee, date) => { const t = istDate(); upsertAttendance(employee, date, { otIn: `${pad2(t.getHours())}:${pad2(t.getMinutes())}`, otInStamp: Date.now(), otOut: "" }); };
  const overtimeCheckOut = (employee, date) => { const t = istDate(); upsertAttendance(employee, date, { otOut: `${pad2(t.getHours())}:${pad2(t.getMinutes())}` }); };
  // returning after an early checkout during office hours — needs approval per Settings → Approvals
  const requestRecheckin = (employee, date) => setData((d) => {
    const att = [...(d.attendance || [])]; const i = att.findIndex((r) => r.employee === employee && r.date === date); if (i < 0) return d;
    const r = att[i];
    if (needsApproval(d.settings, user, "recheckin")) att[i] = { ...r, recheckin: { from: r.outTime, at: nowStamp(), status: "pending" }, markedBy: user.name, markedAt: nowStamp() };
    else att[i] = { ...r, outTime: "", hours: 0, recheckin: { from: r.outTime, at: nowStamp(), status: "approved" }, markedBy: user.name, markedAt: nowStamp() };
    return { ...d, attendance: att };
  });
  const approveRecheckin = (employee, date) => setData((d) => { const att = [...(d.attendance || [])]; const i = att.findIndex((r) => r.employee === employee && r.date === date); if (i < 0) return d; const r = att[i]; att[i] = { ...r, outTime: "", hours: 0, recheckin: { ...(r.recheckin || {}), status: "approved", decidedBy: user.name, decidedAt: nowStamp() } }; return { ...d, attendance: att }; });
  const rejectRecheckin = (employee, date, reason) => setData((d) => { const att = [...(d.attendance || [])]; const i = att.findIndex((r) => r.employee === employee && r.date === date); if (i < 0) return d; const r = att[i]; att[i] = { ...r, recheckin: { ...(r.recheckin || {}), status: "rejected", reason: reason || "", decidedBy: user.name, decidedAt: nowStamp() } }; return { ...d, attendance: att }; });
  const addHoliday = (date, name) => setData((d) => { if (!date) return d; const hol = (d.settings.holidays || []).filter((h) => h.date !== date); return { ...d, settings: { ...d.settings, holidays: [...hol, { date, name: name || "Holiday" }].sort((a, b) => (a.date < b.date ? -1 : 1)) } }; });
  const delHoliday = (date) => setData((d) => ({ ...d, settings: { ...d.settings, holidays: (d.settings.holidays || []).filter((h) => h.date !== date) } }));
  const toggleWeekend = (dow) => setData((d) => { const s = new Set(d.settings.weekendDays || [0]); s.has(dow) ? s.delete(dow) : s.add(dow); return { ...d, settings: { ...d.settings, weekendDays: [...s].sort(), _weekendCustomized: true } }; });

  const addUser = (u) => setData((d) => ({ ...d, employees: [...d.employees, { ...u, history: [...(Array.isArray(u.history) ? u.history : []), { at: nowStamp(), by: user.name, type: "status", detail: (u.status === "Onboarding" ? "Onboarding started" : "Joined the team") + (u.joinDate ? " — " + u.joinDate : "") }] }] }));
  const clearLoginLog = () => setData((d) => ({ ...d, security: { log: [], streak: 0, lockUntil: 0 } }));
  const randomizeDefaultPins = () => setData((d) => {
    const dp = String(d.settings.defaultPin || "1234");
    const employees = d.employees.map((e) => (String(e.pin || "") === dp ? { ...e, pin: randPin() } : e));
    return { ...d, employees };
  });
  const updateEmp = (i, patch) => setData((d) => { const arr = [...d.employees]; arr[i] = { ...arr[i], ...patch }; return { ...d, employees: arr }; });
  const setAccess = (idx, access) => setData((d) => { const arr = [...d.employees]; const tmpl = ((d.settings.rolePerms && d.settings.rolePerms[access]) || ROLE_PRESETS[access] || []); arr[idx] = { ...arr[idx], access, perms: tmpl.slice(), countAttendance: true, countPerformance: access !== "admin", countCapacity: access !== "admin" }; return { ...d, employees: arr }; });
  const togglePerm = (idx, perm) => setData((d) => { const arr = [...d.employees]; const e = { ...arr[idx] }; const s = new Set(e.perms || []); s.has(perm) ? s.delete(perm) : s.add(perm); e.perms = [...s]; arr[idx] = e; return { ...d, employees: arr }; });
  const logEmp = (e, type, detail, extra) => ({ ...e, history: [...(Array.isArray(e.history) ? e.history : []), { at: nowStamp(), by: user.name, type, detail, ...(extra || {}) }] });
  const reviseSalary = (name, amount, fromDate, reason) => { setData((d) => ({ ...d, employees: d.employees.map((e) => { if (e.name !== name) return e; const prev = +e.salary || 0; const amt = +amount || 0; const from = fromDate || todayISO(); const sh = [...(Array.isArray(e.salaryHistory) ? e.salaryHistory : []), { from, amount: amt, prev, reason: reason || "", by: user.name, at: nowStamp() }]; return logEmp({ ...e, salary: amt, salaryHistory: sh }, "salary", `Salary ${amt >= prev ? "increased" : "reduced"} ${fmtINR(prev)} → ${fmtINR(amt)}${reason ? " · " + reason : ""}`, { effective: from }); }) })); notify("Salary revised"); };
  const beginExit = (name, lastDay, kind, reason, settleDate, settleMode) => { setData((d) => { const employees = d.employees.map((e) => e.name !== name ? e : logEmp({ ...e, status: "Notice", noticeFrom: todayISO(), exitDate: lastDay || "", exitKind: kind || "Resignation", exitReason: reason || "", settleDate: settleDate || "", settleMode: settleMode || "payday" }, "status", `Exit initiated — ${kind || "Resignation"}, last working day ${lastDay || "TBD"}${settleDate ? `, F&F settles ${settleDate}` : ""}${reason ? " · " + reason : ""}`)); let payruns = d.payruns || []; if (lastDay) { const exYm = ymOf(lastDay); const emp = employees.find((e) => e.name === name); payruns = payruns.map((p) => (p.month !== exYm || p.status !== "draft") ? p : { ...p, rows: p.rows.map((r) => r.employee === name ? { ...buildPayrunRow(emp, d.settings, exYm), paid: r.paid, paidDate: r.paidDate } : r) }); } return { ...d, employees, payruns }; }); notify("Exit process started"); };
  const completeExit = (name) => { setData((d) => ({ ...d, employees: d.employees.map((e) => e.name !== name ? e : logEmp({ ...e, status: "Exited", exitDate: e.exitDate || todayISO() }, "status", `Marked exited — last working day ${e.exitDate || todayISO()}`)) })); notify("Employee exited"); };
  const cancelExit = (name) => { setData((d) => { const employees = d.employees.map((e) => e.name !== name ? e : logEmp({ ...e, status: "Active", noticeFrom: "", exitDate: "", exitKind: "", exitReason: "", settleDate: "", settleMode: "" }, "status", "Exit cancelled — back to Active")); const emp = employees.find((e) => e.name === name); const payruns = (d.payruns || []).map((p) => p.status !== "draft" ? p : { ...p, rows: p.rows.map((r) => (r.employee === name && r.exit) ? { ...buildPayrunRow(emp, d.settings, p.month), paid: r.paid, paidDate: r.paidDate } : r) }); return { ...d, employees, payruns }; }); notify("Exit cancelled"); };
  const rehireEmp = (name, joinDate) => { setData((d) => ({ ...d, employees: d.employees.map((e) => e.name !== name ? e : logEmp({ ...e, status: "Active", joinDate: joinDate || todayISO(), noticeFrom: "", exitDate: "", exitKind: "", exitReason: "" }, "status", `Re-hired — joining ${joinDate || todayISO()}`)) })); notify("Employee re-hired"); };
  const activateEmp = (name) => { setData((d) => ({ ...d, employees: d.employees.map((e) => e.name !== name ? e : logEmp({ ...e, status: "Active" }, "status", "Onboarding completed — now Active")) })); notify("Employee activated"); };
  const lifecycle = { reviseSalary, beginExit, completeExit, cancelExit, rehireEmp, activateEmp };
  const onboardClient = (obj) => { setData((d) => ({ ...d, clients: [...d.clients, { ...obj, status: "Active", history: [{ at: nowStamp(), by: user.name, type: "status", detail: "Client onboarded" + (obj.startDate ? " — " + obj.startDate : "") }] }] })); notify("Client onboarded"); };
  const closeClient = (name, date, kind, reason) => { setData((d) => ({ ...d, clients: d.clients.map((c) => c.name !== name ? c : ({ ...c, status: kind || "Churned", closeDate: kind === "On Hold" ? "" : (date || todayISO()), closeReason: reason || "", history: [...(Array.isArray(c.history) ? c.history : []), { at: nowStamp(), by: user.name, type: "status", detail: `${kind === "On Hold" ? "Put on hold" : "Closed (churned)"}${kind !== "On Hold" && date ? " — " + date : ""}${reason ? " · " + reason : ""}` }] })) })); notify(kind === "On Hold" ? "Client put on hold" : "Client closed"); };
  const reopenClient = (name) => { setData((d) => ({ ...d, clients: d.clients.map((c) => c.name !== name ? c : ({ ...c, status: "Active", closeDate: "", closeReason: "", history: [...(Array.isArray(c.history) ? c.history : []), { at: nowStamp(), by: user.name, type: "status", detail: "Re-activated" }] })) })); notify("Client reactivated"); };
  const reviseRetainer = (name, amount, fromDate, reason) => { setData((d) => ({ ...d, clients: d.clients.map((c) => { if (c.name !== name) return c; const prev = +c.retainer || 0; const amt = +amount || 0; const from = fromDate || todayISO(); const rh = [...(Array.isArray(c.retainerHistory) ? c.retainerHistory : []), { from, amount: amt, prev, reason: reason || "", by: user.name, at: nowStamp() }]; return { ...c, retainer: amt, retainerHistory: rh, history: [...(Array.isArray(c.history) ? c.history : []), { at: nowStamp(), by: user.name, type: "retainer", detail: `Retainer ${amt >= prev ? "increased" : "reduced"} ${fmtINR(prev)} → ${fmtINR(amt)}${reason ? " · " + reason : ""}`, effective: from }] }; }) })); notify("Retainer revised"); };
  const clientLc = { onboardClient, closeClient, reopenClient, reviseRetainer };
  const toggleModule = (key) => setData((d) => ({ ...d, settings: { ...d.settings, modules: { ...d.settings.modules, [key]: !moduleOn(d.settings, key) } } }));
  const toggleRolePerm = (role, perm) => setData((d) => { const rp = { ...(d.settings.rolePerms || {}) }; const s = new Set(rp[role] || []); s.has(perm) ? s.delete(perm) : s.add(perm); rp[role] = [...s]; return { ...d, settings: { ...d.settings, rolePerms: rp } }; });
  const addDept = (name) => setData((d) => (name && !d.departments.includes(name) ? { ...d, departments: [...d.departments, name] } : d));
  const delDept = (name) => setData((d) => ({ ...d, departments: d.departments.filter((x) => x !== name) }));

  const empNames = data.employees.map((e) => e.name);
  const clientNames = data.clients.map((c) => c.name);
  const delNames = data.deliverables.map((x) => x.name);
  const canManage = user.isOwner || user.role === "admin" || user.role === "manager";

  const staffViews = {
    dashboard: <Dashboard M={M} data={data} go={setView} goSettings={goSettings} setSetting={setSetting} canEdit={user.isOwner || user.role === "admin"} isOwner={user.isOwner} role={user.role} name={user.name} />,
    tasks: <Tasks data={data} M={M} addTask={addTask} updateTask={updateTask} completeTask={requestComplete} onTransfer={transferTask} cloneTask={cloneTask} notify={notify} toggleWorkday={toggleWorkday} delTask={delTask} setTarget={setTarget} clientNames={clientNames} empNames={empNames} delNames={delNames} canSetTarget user={user} generateMonthly={generateMonthly} />,
    approvals: <ApprovalsQueue data={data} setTaskApproval={setTaskApproval} approveTransfer={approveTransfer} rejectTransfer={rejectTransfer} approveRecheckin={approveRecheckin} rejectRecheckin={rejectRecheckin} approveEdit={approveEdit} rejectEdit={rejectEdit} approveReportEdit={approveReportEdit} rejectReportEdit={rejectReportEdit} approveReportInitial={approveReportInitial} rejectReportInitial={rejectReportInitial} delTask={delTask} user={user} />,
    activity: <ActivityLog data={data} user={user} />,
    report: <DailyReport data={data} M={M} delReport={delReport} />,
    trends: <Trends data={data} M={M} />,
    guide: <Guide data={data} />,
    attendance: <Attendance data={data} M={M} empNames={empNames} setAttStatus={setAttStatus} setAttTag={setAttTag} setAttTimes={setAttTimes} clearAttendance={clearAttendance} />,
    settings: <SettingsView data={data} setSetting={setSetting} M={M} isOwner={user.isOwner} initialTab={settingsTab} toggleModule={toggleModule} toggleRolePerm={toggleRolePerm} addDept={addDept} delDept={delDept} addUser={addUser} updateEmp={updateEmp} setAccess={setAccess} togglePerm={togglePerm} onCellEmp={onCell("employees")} onDeleteEmp={onDelete("employees")} addHoliday={addHoliday} delHoliday={delHoliday} toggleWeekend={toggleWeekend} clearLoginLog={clearLoginLog} randomizeDefaultPins={randomizeDefaultPins} lifecycle={lifecycle}
      clientsNode={<Clients data={data} M={M} onCell={onCell("clients")} onAdd={onAdd("clients")} onDelete={onDelete("clients")} cOnCell={onCell("commitments")} cOnAdd={onAdd("commitments")} cOnDelete={onDelete("commitments")} delNames={delNames} clientLc={clientLc} />}
      deliverablesNode={<Deliverables data={data} onCell={onCell("deliverables")} onAdd={onAdd("deliverables")} onDelete={onDelete("deliverables")} />}
      financesNode={<Finances data={data} M={M} onExp={onCell("expenses")} addExp={onAdd("expenses")} delExp={onDelete("expenses")} onRev={onCell("otherRevenue")} addRev={onAdd("otherRevenue")} delRev={onDelete("otherRevenue")} />} />,
    clients: <Clients data={data} M={M} onCell={onCell("clients")} onAdd={onAdd("clients")} onDelete={onDelete("clients")} cOnCell={onCell("commitments")} cOnAdd={onAdd("commitments")} cOnDelete={onDelete("commitments")} delNames={delNames} />,
    employees: <Employees data={data} M={M} />,
    deliverables: <Deliverables data={data} onCell={onCell("deliverables")} onAdd={onAdd("deliverables")} onDelete={onDelete("deliverables")} />,
    capacity: <Capacity M={M} data={data} />,
    performance: <Performance M={M} data={data} />,
    profit: <Profit M={M} data={data} />,
    dept: <Departments M={M} data={data} />,
    hiring: <Hiring data={data} M={M} />,
    finances: <Finances data={data} M={M} onExp={onCell("expenses")} addExp={onAdd("expenses")} delExp={onDelete("expenses")} onRev={onCell("otherRevenue")} addRev={onAdd("otherRevenue")} delRev={onDelete("otherRevenue")} />,
    payroll: <Payroll data={data} M={M} createPayrun={createPayrun} syncPayrun={syncPayrun} updatePayrunRow={updatePayrunRow} setPayrunStatus={setPayrunStatus} togglePayrunPaid={togglePayrunPaid} setAllPayrunPaid={setAllPayrunPaid} delPayrun={delPayrun} />,
  };
  const _today = todayISO();
  const _myAtt = (M.attMap[user.name] && M.attMap[user.name][_today]) || null;
  const checkedInToday = !!(_myAtt && _myAtt.inTime);
  const reportDoneToday = (data.reports || []).some((r) => r.employee === user.name && r.date === _today && (r.status || "submitted") === "submitted");
  const pendingApprovals = data.tasks.filter(taskPending).length + data.tasks.filter((t) => t.transfer && t.transfer.status === "pending").length + data.tasks.filter((t) => t.editReq && t.editReq.status === "pending").length + (data.attendance || []).filter((r) => r.recheckin && r.recheckin.status === "pending").length + (data.reports || []).filter((r) => r.editReq && r.editReq.status === "pending").length + (data.reports || []).filter((r) => r.status === "pending").length;
  const needCheckin = !user.isOwner && isWorkingDay(_today, data.settings) && !checkedInToday;
  const _inOTtoday = !!(_myAtt && _myAtt.otIn && !_myAtt.otOut);
  const _nonWorking = !isWorkingDay(_today, data.settings);
  const needOTGate = !user.isOwner && _nonWorking && !_inOTtoday;
  const _checkedOutToday = !!(_myAtt && _myAtt.outTime);
  const dayLocked = !user.isOwner && _checkedOutToday && !_inOTtoday;
  const _logoutMin = minsOf(data.settings.logoutTime || "19:00");
  const _nowMin = istDate().getHours() * 60 + istDate().getMinutes();
  const _reck = _myAtt && _myAtt.recheckin;
  const dayBtn = (() => {
    const t = _today;
    if (_inOTtoday) return { label: "End overtime", Icon: Clock, on: () => overtimeCheckOut(user.name, t), cls: "out" };
    if (_checkedOutToday) {
      if (_reck && _reck.status === "pending") return { label: "Re-check-in sent", Icon: Clock, on: null, cls: "wait" };
      if (!_nonWorking && _nowMin < _logoutMin) return { label: "Re-check-in", Icon: CalendarCheck, on: () => requestRecheckin(user.name, t), cls: "in" };
      return { label: "Checked out", Icon: CheckCircle2, on: null, cls: "done" };
    }
    if (!checkedInToday) {
      if (_nonWorking) return { label: "Overtime check-in", Icon: Clock, on: () => overtimeCheckIn(user.name, t), cls: "in" };
      return { label: "Check in", Icon: CalendarCheck, on: () => checkIn(user.name, t), cls: "in" };
    }
    if (!reportDoneToday) return { label: "Submit report", Icon: ClipboardCheck, on: () => setView("myreport"), cls: "report" };
    return { label: "Check out", Icon: Clock, on: () => checkOut(user.name, t), cls: "out" };
  })();
  const _gateMode = dayGateMode(_myAtt, data.settings, user, _today);
  const gate = (node) => (_gateMode && _gateMode.blocking)
    ? <DayGate mode={_gateMode.mode} user={user} today={_today} settings={data.settings} checkIn={checkIn} overtimeCheckIn={overtimeCheckIn} requestRecheckin={requestRecheckin} holiday={isHolidayDay(_today, data.settings)} holidayLabel={holidayName(_today, data.settings)} />
    : node;

  const empViews = {
    myhome: <MyHome data={data} M={M} user={user} go={setView} checkIn={checkIn} checkOut={checkOut} overtimeCheckIn={overtimeCheckIn} overtimeCheckOut={overtimeCheckOut} requestRecheckin={requestRecheckin} reportDone={reportDoneToday} />,
    mytasks: gate(<MyTasks data={data} M={M} user={user} addTask={addTask} updateTask={updateTask} completeTask={requestComplete} onTransfer={requestTransfer} cloneTask={cloneTask} notify={notify} toggleWorkday={toggleWorkday} delTask={delTask} requestTaskEdit={requestTaskEdit} clientNames={clientNames} delNames={delNames} locked={dayLocked} />),
    myday: gate(<MyDay data={data} M={M} user={user} updateTask={updateTask} completeTask={requestComplete} toggleWorkday={toggleWorkday} cloneTask={cloneTask} onTransfer={requestTransfer} delTask={delTask} requestTaskEdit={requestTaskEdit} clientNames={clientNames} delNames={delNames} locked={dayLocked} />),
    myattendance: gate(<MyAttendance data={data} M={M} user={user} checkIn={checkIn} checkOut={checkOut} resolveCheckout={resolveCheckout} overtimeCheckIn={overtimeCheckIn} overtimeCheckOut={overtimeCheckOut} requestRecheckin={requestRecheckin} reportDone={reportDoneToday} go={setView} />),
    myreport: gate(<MyReport data={data} M={M} user={user} submitReport={submitReport} requestReportEdit={requestReportEdit} dismissReportEdit={dismissReportEdit} resendReport={resendReport} updateTask={updateTask} />),
    mywork: gate(<MyWork data={data} M={M} user={user} />),
  };

  const adminTmpl = (data.settings.rolePerms && data.settings.rolePerms.admin) || ALL_PERMS;
  const perms = user.isOwner ? ALL_PERMS : (user.role === "admin" ? adminTmpl : (user.perms || []));
  const hasConsole = user.isOwner || user.role === "admin" || user.role === "manager";
  const hasWorkspace = !user.isOwner && !((user.role === "admin" || user.role === "manager") && user.personalWorkspace === false);
  const surface = !hasConsole ? "workspace" : (!hasWorkspace ? "console" : workMode);
  const isWorkspace = surface === "workspace";
  const empNav = EMP_NAV
    .map((g) => ({ group: g.group, items: g.items.filter(([k]) => { const m = EMP_MODULE[k]; return !m || moduleOn(data.settings, m); }) }))
    .filter((g) => g.items.length);
  const staffNav = filterNav(STAFF_NAV, perms)
    .map((g) => ({ group: g.group, collapsible: g.collapsible, items: g.items.filter(([k]) => k === "users" || k === "settings" || k === "dashboard" || moduleOn(data.settings, k)) }))
    .filter((g) => g.items.length);
  const staffNavFull = user.isOwner ? [...staffNav, { group: "Owner", items: [["activity", "Activity Log", Clock]] }] : staffNav;
  const NAV = isWorkspace ? empNav : staffNavFull;
  const views = isWorkspace ? empViews : staffViews;
  const navKeys = NAV.flatMap((g) => g.items.map((i) => i[0]));
  const safeView = views[view] && navKeys.includes(view) ? view : (NAV[0] ? NAV[0].items[0][0] : "dashboard");
  const flatTitle = NAV.flatMap((g) => g.items).find((i) => i[0] === safeView);
  const roleLabel = user.isOwner ? "Owner · Admin" : (user.role === "member" ? user.dept : ROLE_LABEL[user.role]);
  const _meEmp = data.employees.find((e) => e.name === user.name);
  const myAvatar = user.isOwner ? (data.settings.ownerAvatar || "") : ((_meEmp && _meEmp.avatar) || "");

  return (
    <div className={"bk-root" + (navOpen ? " nav-open" : "") + (data.settings.hideTips ? " tips-hidden" : "")} style={themeVars(data.settings)}>
      <style>{CSS}</style>
      {navOpen && <div className="bk-navscrim" onClick={() => setNavOpen(false)} />}
      <aside className={"bk-side" + (navOpen ? " open" : "")}>
        <div className="bk-brand">
          <div className="bk-logo"><img src={data.settings.logo || LOGO} alt={data.settings.company || "Brand Katha"} /></div>
          <div><div className="bk-brand-name">{data.settings.company || "Brand Katha"}</div><div className="bk-brand-sub">{isWorkspace ? "Workspace" : "Operations Console"}</div></div>
          <button className="bk-navclose" onClick={() => setNavOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        {hasConsole && hasWorkspace && (
          <div className="bk-modeswitch">
            <button className={isWorkspace ? "on" : ""} onClick={() => { setWorkMode("workspace"); setView("myhome"); setNavOpen(false); }}>Workspace</button>
            <button className={!isWorkspace ? "on" : ""} onClick={() => { setWorkMode("console"); setView("dashboard"); setNavOpen(false); }}>Console</button>
          </div>
        )}
        <nav>
          {NAV.map((g) => {
            const renderItem = ([k, label, Icon]) => (
              <button key={k} className={"bk-nav-item" + (safeView === k ? " active" : "")} onClick={() => { setView(k); setNavOpen(false); }}>
                <Icon size={17} /> {label}
                {k === "approvals" && pendingApprovals > 0 && <span className="bk-navbadge">{pendingApprovals}</span>}
              </button>
            );
            if (g.collapsible) {
              const hasActive = g.items.some((i) => i[0] === safeView);
              const open = openGroups[g.group] != null ? openGroups[g.group] : hasActive;
              return (
                <div key={g.group} className="bk-nav-group">
                  <button className="bk-nav-grouptog" onClick={() => setOpenGroups((o) => ({ ...o, [g.group]: !open }))}>
                    <span>{g.group}</span><ChevronDown size={14} className={"bk-groupchev" + (open ? " open" : "")} />
                  </button>
                  {open && g.items.map(renderItem)}
                </div>
              );
            }
            return (
              <div key={g.group} className="bk-nav-group">
                <div className="bk-nav-label">{g.group}</div>
                {g.items.map(renderItem)}
              </div>
            );
          })}
        </nav>
        <div className="bk-side-foot">
          {(user.isOwner || user.role === "admin") && <button className="bk-reset" onClick={reset}><RotateCcw size={14} /> Reset to sample</button>}
          <button className={"bk-side-daybtn " + dayBtn.cls} onClick={() => dayBtn.on && dayBtn.on()} disabled={!dayBtn.on} title={dayBtn.label}><dayBtn.Icon size={15} /> {dayBtn.label}</button>
          <button className="bk-side-profile" onClick={() => setProfileOpen(true)} title="View profile · set picture">
            <div className="bk-side-av" style={{ background: DEPT_COLORS[user.dept] || "var(--accent)" }}>
              {myAvatar ? <img className="bk-av-img" src={myAvatar} alt="" /> : user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
            </div>
            <div className="bk-side-pinfo"><b>{user.name}</b><span>{user.isOwner ? "Owner" : (user.dept || ROLE_LABEL[user.role] || "Team member")}</span></div>
            <ChevronRight size={15} className="bk-side-pchev" />
          </button>
        </div>
      </aside>

      <main className="bk-main">
        <header className="bk-top">
          <div className="bk-top-left">
            <button className="bk-hamburger" onClick={() => setNavOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div>
              <div className="bk-crumb">{flatTitle ? flatTitle[1] : ""}</div>
              <h1 className="bk-h1">{TITLES[safeView] || (flatTitle && flatTitle[1])}</h1>
            </div>
          </div>
          <div className="bk-top-right">
            {(() => { const notifs = computeNotifications(data, user); return (
              <div className="bk-notifwrap">
                <button className={"bk-bellbtn" + (notifs.length ? " has" : "")} onClick={() => setNotifOpen((v) => !v)} title="Notifications"><Bell size={17} />{notifs.length > 0 && <span className="bk-bellbadge">{notifs.length}</span>}</button>
                {notifOpen && <>
                  <div className="bk-notifscrim" onClick={() => setNotifOpen(false)} />
                  <div className="bk-notifpanel">
                    <div className="bk-notifhead"><b>Notifications</b><button className="bk-icon-btn" onClick={() => setNotifOpen(false)}><X size={15} /></button></div>
                    {notifs.length === 0
                      ? <div className="bk-notifempty"><Check size={20} /><span>You're all caught up</span></div>
                      : notifs.map((n) => (
                        <button key={n.id} className={"bk-notifrow tone-" + n.tone} onClick={() => { if (n.surface === "console" && hasConsole) setWorkMode("console"); if (n.surface === "workspace" && hasWorkspace) setWorkMode("workspace"); if (n.view) setView(n.view); setNotifOpen(false); }}>
                          <span className="bk-notifdot" /><span className="bk-notiftext">{n.text}</span><ChevronRight size={14} />
                        </button>
                      ))}
                  </div>
                </>}
              </div>
            ); })()}
            <button className={"bk-tipstoggle" + (data.settings.hideTips ? "" : " on")} onClick={() => setSetting("hideTips", !data.settings.hideTips)} title={data.settings.hideTips ? "Show tips & guides" : "Hide tips & guides"}><Info size={16} /> {data.settings.hideTips ? "Tips off" : "Tips on"}</button>
            <span className={"bk-saved" + (saved ? " on" : "")}>{saved ? "Saved" : "Synced"}</span>
            <button className="bk-logout" onClick={() => { if (typeof window !== "undefined" && window.__BK_SIGNOUT__) { window.__BK_SIGNOUT__(); } setUser(null); }} title="Sign out"><LogOut size={16} /></button>
          </div>
        </header>
        <div className="bk-content">{isWorkspace ? views[safeView] : gate(views[safeView])}</div>
      </main>
      {completeAsk && <CompleteLinkModal task={completeAsk} onClose={() => setCompleteAsk(null)} onConfirm={(link) => { finishComplete(completeAsk, link); setCompleteAsk(null); }} />}
      {transferAsk && <TransferModal task={transferAsk} employees={data.employees} user={user} settings={data.settings} onClose={() => setTransferAsk(null)} onConfirm={(to) => transferTask(transferAsk.id, to)} />}
      {toasts.length > 0 && <div className="bk-toasts">{toasts.map((t) => <div key={t.id} className="bk-toast"><Check size={15} /> {t.msg}</div>)}</div>}
      {profileOpen && (
        <div className="bk-modal-scrim" onClick={() => setProfileOpen(false)}>
          <div className="bk-modal bk-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="bk-modal-head"><h3>My profile</h3><button className="bk-icon-btn" onClick={() => setProfileOpen(false)}><X size={16} /></button></div>
            <div className="bk-modal-body">
              <div className="bk-modalform bk-profilebody">
                <div className="bk-profile-av" style={{ background: DEPT_COLORS[user.dept] || "var(--accent)" }}>
                  {myAvatar ? <img className="bk-av-img" src={myAvatar} alt="" /> : user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
                </div>
                <div className="bk-profile-id"><b>{user.name}</b><span>{user.isOwner ? "Owner · Admin" : (user.role === "member" ? user.dept : ROLE_LABEL[user.role])}{!user.isOwner && user.dept && user.role !== "member" ? ` · ${user.dept}` : ""}</span></div>
                <p className="bk-note" style={{ textAlign: "center", margin: "2px 0 6px" }}>Set a profile picture, or leave it blank to show your initials. Square images look best.</p>
                <div className="bk-profile-acts">
                  <label className="bk-login-btn bk-profile-upload"><Upload size={15} /> {myAvatar ? "Change picture" : "Upload picture"}<input type="file" accept="image/*" className="bk-avatar-input" onChange={onPickAvatar} /></label>
                  {myAvatar && <button className="bk-minibtn" onClick={() => { setMyAvatar(""); notify("Profile picture removed"); }}><Trash2 size={14} /> Remove</button>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  COMPLETE-TASK LINK GATE (shared across workspace + console)        */
/* ------------------------------------------------------------------ */
function CompleteLinkModal({ task, onClose, onConfirm }) {
  const [link, setLink] = useState(task && task.link ? task.link : "");
  const ok = !!String(link).trim();
  const go = () => { if (ok) onConfirm(String(link).trim()); };
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal bk-modal-sm bk-cmodal" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head"><h3 className="bk-cm-head"><CheckCircle2 size={17} /> Complete task</h3><button className="bk-icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="bk-modal-body bk-modalform">
          <div className="bk-cm-task">
            <span className="bk-cm-task-ic"><ClipboardCheck size={17} /></span>
            <div className="bk-cm-task-id"><b>{taskLabel(task)}</b><span>{[task && task.client, task && task.due ? prettyDate(task.due) : ""].filter(Boolean).join(" · ") || "Marking as done"}</span></div>
          </div>
          <label className="bk-field bk-field-wide bk-cm-field"><span>Output / proof link <em>required</em></span>
            <div className={"bk-cm-input" + (ok ? " filled" : "")}><Link2 size={15} /><input autoFocus value={link} placeholder="https://…  file, post, page or proof" onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} /></div>
          </label>
          <p className="bk-cm-hint">Every completed task needs a link to its output, so the work stays verifiable in reports.</p>
        </div>
        <div className="bk-modal-foot">
          <button className="bk-minibtn" onClick={onClose}>Cancel</button>
          <button className="bk-login-btn bk-cm-go" disabled={!ok} onClick={go}><Check size={15} /> Mark complete</button>
        </div>
      </div>
    </div>
  );
}

function TransferModal({ task, employees, user, settings, onClose, onConfirm }) {
  const opts = employees.filter((e) => isEmpActive(e) && e.name !== task.assignee).map((e) => e.name);
  const [to, setTo] = useState(opts[0] || "");
  const willApprove = needsApproval(settings, user, "transfer");
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal bk-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head"><h3>Transfer task</h3><button className="bk-icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="bk-modal-body bk-modalform">
          <p className="bk-note" style={{ marginTop: 0 }}>Move <b>{taskLabel(task)}</b> from <b>{task.assignee}</b> to someone else. It counts as one task for them — within their target if they're under it, or as extra if they're already at target.</p>
          <label className="bk-field bk-field-wide"><span>Transfer to</span><select value={to} onChange={(e) => setTo(e.target.value)}>{opts.length === 0 && <option value="">No one available</option>}{opts.map((n) => <option key={n}>{n}</option>)}</select></label>
          {willApprove && <p className="bk-note" style={{ margin: "4px 0 0" }}>This transfer will need a senior's approval before it takes effect.</p>}
        </div>
        <div className="bk-modal-foot">
          <button className="bk-minibtn" onClick={onClose}>Cancel</button>
          <button className="bk-login-btn" disabled={!to} onClick={() => to && onConfirm(to)}><ArrowRightLeft size={15} /> {willApprove ? "Request transfer" : "Transfer"}</button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  LOGIN                                                              */
/* ------------------------------------------------------------------ */
function Login({ data, onLogin, recordFail, recordSuccess }) {
  const [mode, setMode] = useState("employee");
  const [ident, setIdent] = useState("");
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");
  const [, force] = useState(0);
  const sec = data.security || { streak: 0, lockUntil: 0 };
  const lockUntil = sec.lockUntil || 0;
  const streak = sec.streak || 0;
  useEffect(() => { if (lockUntil <= Date.now()) return; const t = setInterval(() => force((x) => x + 1), 500); return () => clearInterval(t); }, [lockUntil]);
  const locked = lockUntil > Date.now();
  const lockLeft = Math.max(0, Math.ceil((lockUntil - Date.now()) / 1000));
  const lockText = (s) => (s >= 60 ? `${Math.ceil(s / 60)} min` : `${s}s`);

  const fail = (msg, info) => {
    if (recordFail) recordFail(info || { mode });
    const n = streak + 1;
    if (n >= 5) setErr("Too many failed attempts — sign-in is temporarily locked. Each further attempt locks it for longer.");
    else setErr(`${msg} (${5 - n} attempt${5 - n === 1 ? "" : "s"} before lockout)`);
  };
  const succeed = (u, info) => { if (recordSuccess) recordSuccess(info || { mode, ident: u.name }); setErr(""); onLogin(u); };

  const submit = () => {
    if (locked) return;
    setErr("");
    if (mode === "admin") {
      if (pin === String(data.settings.adminPin || "admin")) succeed({ name: "Owner", role: "admin", dept: "Management", perms: ALL_PERMS.slice(), isOwner: true }, { mode: "admin", ident: "Owner" });
      else fail("Incorrect admin PIN.", { mode: "admin", ident: "(admin)" });
    } else {
      const id = ident.trim().toLowerCase();
      if (!id) { setErr("Enter your username or business email."); return; }
      const emp = data.employees.find((e) => isEmpActive(e) && (
        String(e.email || "").toLowerCase() === id ||
        String(e.username || "").toLowerCase() === id ||
        String(e.email || "").toLowerCase().split("@")[0] === id ||
        String(e.name || "").toLowerCase() === id));
      if (!emp) { fail("No active user with that email/username.", { mode: "employee", ident: ident.trim() }); return; }
      if (pin === empPin(emp)) succeed({ name: emp.name, role: emp.access || "member", dept: emp.dept, perms: emp.perms || [], isOwner: false }, { mode: "employee", ident: emp.name });
      else fail("Incorrect PIN.", { mode: "employee", ident: emp.name });
    }
  };

  return (
    <div className="bk-login-root" style={themeVars(data.settings)}>
      <style>{CSS}</style>
      <div className="bk-login-art">
        <div className="bk-login-glow" />
        <div className="bk-login-brand">
          <div className="bk-logo bk-logo-lg"><img src={data.settings.logo || LOGO} alt={data.settings.company || "Brand Katha"} /></div>
          <div className="bk-login-name">{data.settings.company || "Brand Katha"}</div>
          <div className="bk-login-tag">Agency Operations &amp; Daily Reporting</div>
        </div>
        <ul className="bk-login-points">
          <li><CheckCircle2 size={16} /> Sign in with your business email</li>
          <li><CheckCircle2 size={16} /> Track daily tasks, targets &amp; reports</li>
          <li><CheckCircle2 size={16} /> Live capacity, performance &amp; profitability</li>
        </ul>
      </div>
      <div className="bk-login-panel">
        <div className="bk-login-card">
          <h2>Sign in</h2>
          <p className="bk-login-sub">Welcome back — pick how you're signing in.</p>
          <div className="bk-seg">
            <button className={mode === "employee" ? "on" : ""} onClick={() => { setMode("employee"); setErr(""); }}><UserCircle size={16} /> Team member</button>
            <button className={mode === "admin" ? "on" : ""} onClick={() => { setMode("admin"); setErr(""); }}><ShieldCheck size={16} /> Owner PIN</button>
          </div>
          {mode === "employee" && (
            <label className="bk-field"><span><AtSign size={12} /> Username or business email</span>
              <input value={ident} placeholder="username or you@brandkatha.in" autoComplete="username"
                onChange={(e) => setIdent(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} />
            </label>
          )}
          <label className="bk-field"><span><Lock size={12} /> {mode === "admin" ? "Admin PIN" : "PIN"}</span>
            <input type="password" value={pin} placeholder={mode === "admin" ? "Enter admin PIN" : "Enter your PIN"} autoComplete="current-password"
              onChange={(e) => setPin(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} />
          </label>
          {mode === "admin" && <p className="bk-login-hint">Master owner login for setup &amp; recovery — opens the console only, with no personal workspace. If you also work in the agency, sign in on the <b>Team member</b> tab with your own admin account to get your workspace, attendance &amp; tasks.</p>}
          {err && <div className="bk-login-err">{err}</div>}
          <button className="bk-login-btn" onClick={submit} disabled={locked}>{locked ? `Locked — try in ${lockText(lockLeft)}` : mode === "admin" ? "Enter console" : "Open my workspace"}</button>
          <p className="bk-login-note">Sign-in runs entirely in your browser, so PINs identify who's working — they are <b>not</b> a substitute for real security. Repeated wrong attempts lock sign-in for progressively longer (30s, then 1, 2, 5, 15 min) and are logged for the admin. The admin manages PINs in Users &amp; Roles. Don't store sensitive real data here until it's moved to a secured backend.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  VIEWS                                                              */
/* ------------------------------------------------------------------ */
const DASH_WIDGETS = [
  { id: "m_revenue", label: "Total Revenue", group: "Metrics" },
  { id: "m_profit", label: "Net Profit", group: "Metrics" },
  { id: "m_cost", label: "Operating Cost", group: "Metrics" },
  { id: "m_clients", label: "Active Clients", group: "Metrics" },
  { id: "m_capacity", label: "Capacity Used", group: "Metrics" },
  { id: "m_tasks", label: "Tasks This Month", group: "Metrics" },
  { id: "q_today", label: "Tasks done today", group: "Quick stats" },
  { id: "q_carry", label: "Carry-forward open", group: "Quick stats" },
  { id: "q_hit", label: "Hit target today", group: "Quick stats" },
  { id: "q_reports", label: "Daily reports submitted", group: "Quick stats" },
  { id: "c_revenue", label: "Revenue & Profit trend", group: "Charts & panels" },
  { id: "c_tasks7", label: "Tasks completed — 7 days", group: "Charts & panels" },
  { id: "c_deptutil", label: "Department utilization", group: "Charts & panels" },
  { id: "p_watchlist", label: "Watchlist", group: "Charts & panels" },
];
const DASH_DEFAULT = DASH_WIDGETS.map((w) => w.id);
const DASH_GROUPS = ["Metrics", "Quick stats", "Charts & panels"];
const DASH_DESC = {
  m_revenue: "Retainers + project income this month", m_profit: "Revenue minus all costs, with margin", m_cost: "Salaries + expenses this month",
  m_clients: "Count of active clients", m_capacity: "Team task-slots used vs available", m_tasks: "Tasks done vs assigned this month",
  q_today: "Today's completed vs target", q_carry: "Overdue tasks still open", q_hit: "People who hit target today", q_reports: "Daily reports submitted today",
  c_revenue: "3-month revenue & profit line chart", c_tasks7: "Last 7 days of completions vs target", c_deptutil: "Each department's load vs capacity", p_watchlist: "Key people, clients & revenue callouts",
};

function AppearanceSettings({ data, setSetting }) {
  const s = data.settings;
  const mode = s.themeMode || "gradient";
  const from = s.themeFrom || "#2f80ed";
  const to = s.themeTo || "#0b4ea2";
  const onLogo = (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    if (f.size > 1024 * 1024) { alert("Please use a logo under 1 MB."); return; }
    const r = new FileReader(); r.onload = () => setSetting("logo", r.result); r.readAsDataURL(f);
  };
  const presets = [["#2f80ed", "#0b4ea2"], ["#7d3cff", "#4311a8"], ["#16a34a", "#065f46"], ["#e8590c", "#9a3412"], ["#0891b2", "#155e75"], ["#db2777", "#86198f"], ["#0b2545", "#13539e"], ["#475569", "#1e293b"]];
  const previewGrad = mode === "solid" ? from : `linear-gradient(100deg,${from},${to})`;

  return <>
    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Organisation</h3></div>
      <div className="bk-form-grid">
        <label className="bk-field"><span>Organisation name</span><input value={s.company || ""} onChange={(e) => setSetting("company", e.target.value)} /></label>
        <label className="bk-field"><span>Address (shown on payslips)</span><input value={s.companyAddress || ""} placeholder="Pune, Maharashtra 411038, India" onChange={(e) => setSetting("companyAddress", e.target.value)} /></label>
      </div>
      <div className="bk-subhead">Logo</div>
      <p className="bk-note bk-tip">Shown in the sidebar and on the sign-in screen. Square PNG or SVG works best (under 1 MB).</p>
      <div className="bk-logorow">
        <div className="bk-logoprev"><img src={s.logo || LOGO} alt="logo" /></div>
        <div className="bk-logoacts">
          <label className="bk-minibtn bk-uploadbtn"><Upload size={14} /> Upload logo<input type="file" accept="image/*" onChange={onLogo} hidden /></label>
          {s.logo ? <button className="bk-minibtn" onClick={() => setSetting("logo", "")}>Remove (use default)</button> : <span className="bk-note" style={{ margin: 0 }}>Using the default logo.</span>}
        </div>
      </div>
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Colour theme</h3><button className="bk-minibtn" onClick={() => { setSetting("themeMode", "gradient"); setSetting("themeFrom", "#2f80ed"); setSetting("themeTo", "#0b4ea2"); }}>↺ Reset</button></div>
      <p className="bk-note bk-tip">This recolours every accent in the app — buttons, switches, active tabs and highlights. Choose a single colour or a two-colour gradient.</p>

      <div className="bk-seg bk-thememode">
        <button className={mode === "gradient" ? "on" : ""} onClick={() => setSetting("themeMode", "gradient")}>Gradient</button>
        <button className={mode === "solid" ? "on" : ""} onClick={() => setSetting("themeMode", "solid")}>Single colour</button>
      </div>

      <div className="bk-colorrow">
        <label className="bk-colorpick"><span>{mode === "solid" ? "Theme colour" : "Gradient start"}</span><input type="color" value={from} onChange={(e) => setSetting("themeFrom", e.target.value)} /><b>{from}</b></label>
        {mode === "gradient" && <label className="bk-colorpick"><span>Gradient end</span><input type="color" value={to} onChange={(e) => setSetting("themeTo", e.target.value)} /><b>{to}</b></label>}
      </div>

      <div className="bk-subhead">Quick palettes</div>
      <div className="bk-palettes">
        {presets.map(([a, b], i) => (
          <button key={i} className="bk-palette" title={`${a} → ${b}`} style={{ background: `linear-gradient(100deg,${a},${b})` }} onClick={() => { setSetting("themeMode", "gradient"); setSetting("themeFrom", a); setSetting("themeTo", b); }} />
        ))}
      </div>

      <div className="bk-subhead">Preview</div>
      <div className="bk-themeprev">
        <div className="bk-themeprev-bar" style={{ background: previewGrad }}>{s.company || "Brand Katha"}</div>
        <button className="bk-login-btn" style={{ width: "auto", padding: "11px 22px" }}>Open my workspace</button>
        <span className="bk-themeprev-chip" style={{ background: previewGrad }}>Active tab</span>
      </div>
    </div>
  </>;
}

function PayrollSettings({ data, setSetting }) {
  const pay = data.settings.payroll || { applyDeductions: false, payDay: "", components: [] };
  const set = (patch) => setSetting("payroll", { ...pay, ...patch });
  const setComp = (id, patch) => set({ components: (pay.components || []).map((c) => (c.id === id ? { ...c, ...patch } : c)) });
  const addComp = () => set({ components: [...(pay.components || []), { id: uid(), name: "", type: "fixed" }] });
  const delComp = (id) => set({ components: (pay.components || []).filter((c) => c.id !== id) });
  const onLogo = (e) => { const fl = e.target.files && e.target.files[0]; if (!fl) return; if (fl.size > 1024 * 1024) { alert("Please use a logo under 1 MB."); return; } const r = new FileReader(); r.onload = () => set({ logo: r.result }); r.readAsDataURL(fl); };
  const modOn = moduleOn(data.settings, "payroll");
  const toggleMod = () => setSetting("modules", { ...(data.settings.modules || {}), payroll: !modOn });
  return <>
    <div className="bk-card bk-panel">
      <label className="bk-switchrow">
        <button className={"bk-switch" + (modOn ? " on" : "")} onClick={toggleMod} aria-label="toggle"><span /></button>
        <div><b>Payroll module {modOn ? "enabled" : "disabled"}</b><small>When off, Payroll is hidden from the Console navigation for everyone. Your payruns and these settings are kept, and reappear when you switch it back on.</small></div>
      </label>
    </div>
    {!modOn && <p className="bk-note">Payroll is currently <b>off</b> — it's hidden from the Console for everyone. Turn it on to configure payslip branding, statutory deductions and the pay schedule.</p>}
    {modOn && <>
    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Payslip branding</h3><span className="bk-tag">optional</span></div>
      <p className="bk-note bk-tip">By default payslips use your main organisation logo, name and address (Settings → Branding &amp; Theme). Override them here if payslips should carry a different brand — e.g. a registered legal entity name or a separate payroll logo. Leave blank to use the main branding.</p>
      <div className="bk-form-grid">
        <label className="bk-field"><span>Brand name on payslip</span><input value={pay.company || ""} placeholder={data.settings.company || "Company"} onChange={(e) => set({ company: e.target.value })} /></label>
        <label className="bk-field"><span>Address on payslip</span><input value={pay.address || ""} placeholder={data.settings.companyAddress || "Address"} onChange={(e) => set({ address: e.target.value })} /></label>
      </div>
      <div className="bk-subhead">Payslip logo</div>
      <div className="bk-logorow">
        <div className="bk-logoprev"><img src={pay.logo || data.settings.logo || LOGO} alt="logo" /></div>
        <div className="bk-logoacts">
          <label className="bk-minibtn bk-uploadbtn"><Upload size={14} /> Upload payslip logo<input type="file" accept="image/*" onChange={onLogo} hidden /></label>
          {pay.logo ? <button className="bk-minibtn" onClick={() => set({ logo: "" })}>Remove (use main logo)</button> : <span className="bk-note" style={{ margin: 0 }}>Using the main organisation logo.</span>}
        </div>
      </div>
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Statutory deductions</h3><span className="bk-tag">optional</span></div>
      <p className="bk-note bk-tip">Define your deduction <b>components</b> here — just the name and how it's calculated (a <b>fixed ₹ amount</b> or a <b>percentage</b> of salary). You then set each person's actual figure in <b>Users &amp; Roles → Salary structure</b>, so the same component (e.g. <b>PF @ 12%</b> or <b>Professional Tax ₹200</b>) can differ per employee. Components flow into payruns &amp; payslips as resolved rupee amounts. Net pay = payable − deductions. Deductions don't change the salary <b>expense</b> in Finances.</p>
      <label className="bk-switchrow">
        <button className={"bk-switch" + (pay.applyDeductions ? " on" : "")} onClick={() => set({ applyDeductions: !pay.applyDeductions })} aria-label="toggle"><span /></button>
        <div><b>Always show the deductions &amp; net-pay columns in payruns</b><small>When off, columns still appear automatically for any run that has deductions. Payslips always show a deductions section.</small></div>
      </label>
      <div className="bk-subhead">Deduction components</div>
      <div className="bk-deducts">
        {(pay.components || []).length === 0 && <div className="bk-empty">No components yet. Add one like “Professional Tax” (fixed) or “PF” (percentage).</div>}
        {(pay.components || []).map((c) => (
          <div key={c.id} className="bk-deduct-row">
            <input className="bk-deduct-name" value={c.name} placeholder="e.g. Professional Tax, PF, TDS" onChange={(e) => setComp(c.id, { name: e.target.value })} />
            <select className="bk-deduct-type" value={c.type || "fixed"} onChange={(e) => setComp(c.id, { type: e.target.value })}>
              <option value="fixed">Fixed amount ({data.settings.currency || "₹"})</option>
              <option value="percent">Percentage (% of salary)</option>
            </select>
            <button className="bk-icon-btn" onClick={() => delComp(c.id)} title="Remove"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
      <div className="bk-deduct-foot">
        <button className="bk-minibtn" onClick={addComp}><Plus size={14} /> Add component</button>
        <span className="bk-note" style={{ margin: 0 }}>{(pay.components || []).length} component{(pay.components || []).length === 1 ? "" : "s"} · set each person's value under their <b>Salary structure</b>.</span>
      </div>
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Pay schedule</h3></div>
      <div className="bk-form-grid">
        <label className="bk-field"><span>Default pay day of month</span><input type="number" min="1" max="31" value={pay.payDay || ""} placeholder="e.g. 5" onChange={(e) => set({ payDay: e.target.value })} /></label>
      </div>
      <p className="bk-note bk-tip">Informational only — used as a reminder of when salaries are usually disbursed. It doesn't trigger anything automatically.</p>
    </div>
    </>}
  </>;
}

function DashboardSettings({ data, setSetting }) {
  const dash = Array.isArray(data.settings.dashboard) ? data.settings.dashboard : DASH_DEFAULT;
  const show = (id) => dash.includes(id);
  const toggle = (id) => setSetting("dashboard", show(id) ? dash.filter((x) => x !== id) : [...dash, id]);
  const groupOf = (id) => { const w = DASH_WIDGETS.find((x) => x.id === id); return w ? w.group : ""; };
  const move = (id, dir) => {
    const arr = [...dash]; const g = groupOf(id);
    const slots = arr.map((x, k) => ({ x, k })).filter((o) => groupOf(o.x) === g).map((o) => o.k);
    const pos = slots.findIndex((k) => arr[k] === id); const tgt = pos + dir;
    if (tgt < 0 || tgt >= slots.length) return;
    const a = slots[pos], b = slots[tgt]; [arr[a], arr[b]] = [arr[b], arr[a]];
    setSetting("dashboard", arr);
  };
  const groupSet = (g, on) => {
    const ids = DASH_WIDGETS.filter((w) => w.group === g).map((w) => w.id);
    setSetting("dashboard", on ? [...dash, ...ids.filter((id) => !dash.includes(id))] : dash.filter((id) => !ids.includes(id)));
  };
  const shown = dash.filter((id) => DASH_WIDGETS.some((w) => w.id === id)).length;
  const dashRoles = data.settings.dashRoles || {};
  const adminVis = Array.isArray(dashRoles.admin) ? dashRoles.admin : DASH_DEFAULT;
  const mgrVis = Array.isArray(dashRoles.manager) ? dashRoles.manager : DASH_DEFAULT;
  const roleVis = (role) => (role === "admin" ? adminVis : mgrVis);
  const roleOn = (role, id) => roleVis(role).includes(id);
  const toggleRole = (role, id) => { const cur = roleVis(role); const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; setSetting("dashRoles", { ...dashRoles, [role]: next }); };

  return (
    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Dashboard layout</h3><span className="bk-tag">{shown} of {DASH_WIDGETS.length} shown</span></div>
      <p className="bk-note bk-tip">Choose which cards appear on the <b>Agency Overview</b> and in what order. The switch turns a card on or off for everyone; the <b>Admin</b> and <b>Manager</b> checkboxes control who can see each card. You (the owner) always see every card that's switched on. Changes apply instantly.</p>
      {DASH_GROUPS.map((g) => {
        const gw = DASH_WIDGETS.filter((w) => w.group === g);
        const enabled = dash.filter((id) => gw.some((w) => w.id === id));
        const disabled = gw.filter((w) => !dash.includes(w.id)).map((w) => w.id);
        const ordered = [...enabled, ...disabled];
        return (
          <div key={g} className="bk-dashgroup">
            <div className="bk-dashgroup-head">
              <div className="bk-subhead">{g} <span className="bk-dashcount">{enabled.length}/{gw.length}</span></div>
              <div className="bk-dashgroup-acts"><button className="bk-minibtn" onClick={() => groupSet(g, true)}>Show all</button><button className="bk-minibtn" onClick={() => groupSet(g, false)}>Hide all</button></div>
            </div>
            <div className="bk-dashlist">
              {ordered.map((id) => {
                const w = gw.find((x) => x.id === id); const on = show(id); const idx = enabled.indexOf(id);
                return (
                  <div key={id} className={"bk-dashitem" + (on ? "" : " off")}>
                    <button className={"bk-switch" + (on ? " on" : "")} onClick={() => toggle(id)} aria-label={on ? "Hide" : "Show"}><span /></button>
                    <span className="bk-dashitem-name">{w.label}<small>{DASH_DESC[id] || ""}</small></span>
                    {on && <div className="bk-dashvis">
                      <label className={"bk-vischk" + (roleOn("admin", id) ? " on" : "")}><input type="checkbox" checked={roleOn("admin", id)} onChange={() => toggleRole("admin", id)} /> Admin</label>
                      <label className={"bk-vischk" + (roleOn("manager", id) ? " on" : "")}><input type="checkbox" checked={roleOn("manager", id)} onChange={() => toggleRole("manager", id)} /> Manager</label>
                    </div>}
                    <div className="bk-dashitem-acts">
                      {on && <>
                        <button className="bk-icon-btn" title="Move up" disabled={idx === 0} onClick={() => move(id, -1)}><ChevronRight size={15} style={{ transform: "rotate(-90deg)" }} /></button>
                        <button className="bk-icon-btn" title="Move down" disabled={idx === enabled.length - 1} onClick={() => move(id, 1)}><ChevronRight size={15} style={{ transform: "rotate(90deg)" }} /></button>
                      </>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      <button className="bk-minibtn" onClick={() => setSetting("dashboard", DASH_DEFAULT)}>↺ Reset to default layout</button>
    </div>
  );
}

function Guide({ data }) {
  const co = (data.settings && data.settings.company) || "Brand Katha";
  const [sec, setSec] = useState("start");
  const go = (id) => { setSec(id); const el = document.getElementById("g-" + id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  useEffect(() => {
    const ids = TOC.map((t) => "g-" + t[0]);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setSec(vis[0].target.id.replace("g-", ""));
    }, { rootMargin: "-12% 0px -75% 0px", threshold: 0 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  const TOC = [["start", "Getting started"], ["concepts", "Core ideas"], ["flow", "How a month flows"], ["dashboard", "Dashboard"], ["tasks", "Tasks & Targets"], ["approvals", "Approvals"], ["attendance", "Attendance & overtime"], ["trends", "Trends"], ["analytics", "Capacity · Performance · Profit"], ["clients", "Clients & commitments"], ["team", "Team & lifecycle"], ["payroll", "Payroll"], ["hiring", "Hiring simulator"], ["finances", "Finances"], ["settings", "Settings"], ["notif", "Notifications & tips"]];
  const Flow = ({ steps }) => <div className="bk-flow">{steps.map((s, i) => <React.Fragment key={i}>{i > 0 && <span className="bk-flowarrow">→</span>}<span className="bk-flowchip" style={s.c ? { borderColor: s.c, color: s.c } : null}>{s.t}</span></React.Fragment>)}</div>;
  const Eg = ({ children }) => <div className="bk-guide-eg"><span className="bk-guide-egtag">Example</span><div>{children}</div></div>;
  const Tip = ({ children }) => <div className="bk-guide-tip2"><span className="bk-guide-tiptag">Tip</span><div>{children}</div></div>;
  const Def = ({ term, children }) => <div className="bk-guide-def"><b>{term}</b><span>{children}</span></div>;
  useEffect(() => {
    const ids = TOC.map((t) => t[0]);
    const els = ids.map((id) => document.getElementById("g-" + id)).filter(Boolean);
    if (!els.length) return;
    const visible = {};
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { visible[e.target.id] = e.isIntersecting; });
      const first = ids.find((id) => visible["g-" + id]);
      if (first) setSec(first);
    }, { rootMargin: "-80px 0px -65% 0px", threshold: 0 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return (
    <div className="bk-guide">
      <aside className="bk-guide-toc">
        <div className="bk-guide-toc-h">Contents</div>
        {TOC.map(([id, t]) => <button key={id} className={"bk-guide-link" + (sec === id ? " on" : "")} onClick={() => go(id)}>{t}</button>)}
      </aside>
      <div className="bk-guide-body">
        <section id="g-start" className="bk-guide-sec">
          <h2>Getting started</h2>
          <p>{co} is organised around two surfaces, and the switcher (top-left, under the logo) appears for anyone who can see both:</p>
          <Flow steps={[{ t: "Workspace — your own space" }, { t: "Operations Console — managing the agency" }]} />
          <p>The <b>Workspace</b> is personal: check in and out, see the tasks assigned to you, plan your day, and file your daily report. The <b>Operations Console</b> is for running the agency: the whole team, analytics, clients, payroll and settings. An employee normally lives entirely in the Workspace; a manager or admin moves between both.</p>
          <h3>Signing in &amp; access levels</h3>
          <p>People sign in with a <b>username or business email</b> plus a <b>PIN</b>. What someone can open depends on their access level:</p>
          <Def term="Employee">Personal Workspace only — their tasks, day, attendance and reports.</Def>
          <Def term="Manager">Workspace plus the Console modules their <b>role template</b> grants (for example tasks, approvals and analytics, but not payroll).</Def>
          <Def term="Admin">Full Console including Settings.</Def>
          <Def term="Owner">A master sign-in that sees everything and is never blocked by approval rules.</Def>
          <p>Dates run on <b>IST</b>. And one thing stated honestly everywhere it matters: this is a planning and operations tool, <b>not a real security system</b> — PINs gate convenience, not secrets, so don't store anything truly sensitive.</p>
          <Eg>A person set as <b>Manager</b> opens the app and sees their own Workspace plus the Console sections their role template allows. A person set as <b>Employee</b> signs in and only ever sees their Workspace — the Console isn't offered to them.</Eg>
        </section>

        <section id="g-concepts" className="bk-guide-sec">
          <h2>Core ideas</h2>
          <p>A few words mean specific things in {co}. Getting these straight makes the rest of the app obvious:</p>
          <Def term="Deliverable">A type of work the agency produces — a Reel, a Static Post, a Landing Page, an Ad Campaign. Each deliverable belongs to a department.</Def>
          <Def term="Commitment">How many of a deliverable a client is owed per month. "Client A: 40 Reels + 20 Static Posts" is two commitments. Commitments describe the promise, not the work itself.</Def>
          <Def term="Task">One actual unit of work assigned to one person on a date — "make a Reel for Client A, due the 12th". Tasks are what people complete; commitments are what tasks add up to.</Def>
          <Def term="Daily target">How many tasks a person is expected to complete per day. Defaults to 3 and can be set per person.</Def>
          <Def term="Reporting month">The month the Console is currently showing (set in Settings). All the money and performance figures are for this month unless a page says otherwise.</Def>
          <Def term="Retainer / MRR">A client's monthly fee. Added up across active clients, that's your recurring revenue (MRR).</Def>
        </section>

        <section id="g-flow" className="bk-guide-sec">
          <h2>How a month flows</h2>
          <p>If you're new to running the agency in {co}, this is the rhythm most teams settle into. Nothing here is forced — it's just the order in which the pieces naturally fit together.</p>
          <ol className="bk-guide-steps">
            <li><b>Set the reporting month.</b> In Settings, point the Console at the month you're running. Every figure follows from this.</li>
            <li><b>Check clients &amp; commitments.</b> Make sure each active client's retainer and monthly commitments are current — onboard new clients, revise any fees, pause or close anyone who's left.</li>
            <li><b>Assign the work.</b> On Tasks &amp; Targets, set each person's daily target and create their tasks against client deliverables, with due dates spread through the month.</li>
            <li><b>Run the days.</b> People check in, complete their tasks and file daily reports; carry-forward keeps anything unfinished visible, and you clear approvals as they come up.</li>
            <li><b>Watch the signals.</b> Glance at the Dashboard for the month's health and Trends for the direction of travel; rebalance work if Capacity or Performance flags a problem.</li>
            <li><b>Close the month.</b> Create and approve the payroll run, mark people paid, send each client their delivered-vs-committed report, and review Performance and Profitability before rolling into the next month.</li>
          </ol>
          <Tip>You don't have to do these in lockstep. Day to day you'll mostly live in Tasks &amp; Targets and Approvals; the client, payroll and review steps cluster around the start and end of the month.</Tip>
        </section>

        <section id="g-dashboard" className="bk-guide-sec">
          <h2>Dashboard</h2>
          <p>The Console landing page — a single-screen health check for the reporting month. It shows revenue, cost, profit and margin; team task achievement; client and headcount counts; and a revenue-vs-profit trend line for context. Nothing is edited here: it's the at-a-glance view, and every number has a dedicated page (Finances, Performance, Profitability, Trends) where you can see how it's built.</p>
          <Eg>You open the Console in the morning, glance at the Dashboard, and see margin is healthy but team achievement dipped — so you click into Performance to see who's carrying overdue work.</Eg>
        </section>

        <section id="g-tasks" className="bk-guide-sec">
          <h2>Tasks &amp; Targets</h2>
          <p>This is the operational heart of the app, and the one screen managers use daily. Each person carries a <b>daily target</b>, and each day is scored on the tasks <b>due that day</b> against that target.</p>
          <div className="bk-guide-viz"><div className="bk-vizrow"><span>Target: 5</span><span>Done: 4</span><span className="bk-vizach">Achievement 80%</span></div><div className="bk-vizbar"><i style={{ width: "80%" }} /></div></div>
          <h3>Kinds of work</h3>
          <Def term="Normal task">Done once. Marked complete and it's finished.</Def>
          <Def term="Multi-day task">Ongoing work that recurs each day until you close it — every day it's worked counts as one completed task. Good for retainers like community management.</Def>
          <Def term="Carry-forward">A task that's past due and still open. It doesn't vanish — it rolls forward and keeps showing until done, so nothing slips silently.</Def>
          <Def term="Blocked">Work that's stuck waiting on something. It's parked and doesn't count against the day.</Def>
          <Def term="Extra">Anything completed beyond the daily target — surfaced separately so over-delivery is visible.</Def>
          <p>The task lifecycle, and the two ways it can branch:</p>
          <Flow steps={[{ t: "Open" }, { t: "In progress", c: "#1f6feb" }, { t: "Done", c: "#1f6f43" }]} />
          <Flow steps={[{ t: "Past due & open → Carry-forward", c: "#b03a21" }, { t: "Stuck → Blocked", c: "#8a6d1f" }]} />
          <h3>Assigning &amp; views</h3>
          <p>Open any person to set their daily target and add tasks — pick a client deliverable (or tick <b>Additional</b> for one-off work), choose a due date, and it's theirs. Toggle between <b>List</b> (per-person, per-day) and <b>Calendar</b> (a month heat-map of deliverables); clicking a calendar day jumps you to it.</p>
          <h3>When nobody has been given work</h3>
          <p>Important fairness rule: if a person has <b>nothing assigned, carried over, or done</b> on a day, that day is treated as a neutral <b>"No tasks assigned"</b> — shown in grey, <b>not</b> as a 0% missed target — and it's left out of their achievement so an empty day never drags their numbers down. The Tasks screen also flags how many people are in that state, so you can assign work or consciously leave the day empty.</p>
          <Eg>Client A has committed 40 Reels this month. You assign Reels across the Design team with due dates spread through the month; each person sees their share and marks them done as they go. Separately, if Person B simply wasn't given anything on Tuesday, Tuesday reads "No tasks assigned" for them — neutral, not a failure — and a note tells you two people have no work today.</Eg>
          <Tip>Achievement is <b>done ÷ target</b>, capped at 100%. Completing more than the target doesn't inflate the percentage — the surplus shows up as <b>Extra</b> instead — so the score stays an honest "did they hit the day's bar?" rather than a number you can game.</Tip>
        </section>

        <section id="g-approvals" className="bk-guide-sec">
          <h2>Approvals</h2>
          <p>You choose (Settings → Approvals) which actions need a senior's sign-off before they count. The candidates are completing a task done in <b>overtime</b>, <b>transferring</b> a task to someone else, and <b>returning after an early checkout</b>. You can require approval per access level — say, gate Employees but not Managers.</p>
          <p>Anything gated lands in the <b>Approvals</b> queue and stays out of reports and analytics until it's cleared — though the person can still mark the work done while it waits. Approve it and it counts; reject it (optionally with a reason) and it doesn't. The Owner is never gated.</p>
          <Eg>Task-completion approval is on for Employees. An employee finishes a task during weekend overtime — it shows as done to them but sits as <b>pending</b> in the queue. It only enters their report and the team's achievement once a manager approves it.</Eg>
        </section>

        <section id="g-attendance" className="bk-guide-sec">
          <h2>Attendance &amp; overtime</h2>
          <p>People check in and out from their Workspace. The Console shows a monthly grid, a single-day view and custom date ranges, with <b>late-in</b> and <b>early-out</b> flags measured against the office hours you set. Holidays and weekend days are configured in Settings and shown distinctly.</p>
          <p>Work outside normal hours — weekends, holidays, or after the configured logout time — runs through a separate <b>overtime check-in</b> so it's tracked on its own and can be made subject to approval.</p>
          <Eg>Office hours end at 7pm. Someone checking in at 9pm on a Sunday is recorded as overtime, kept separate from regular attendance, and (if you've set it that way) any task they complete then waits for approval.</Eg>
        </section>

        <section id="g-trends" className="bk-guide-sec">
          <h2>Trends</h2>
          <p>Where the Dashboard is "now", Trends answers "which way is this going?" — six months of history in one place: team <b>achievement</b> month over month with a selectable person to compare, <b>capacity utilization</b>, <b>recurring revenue (MRR)</b>, and <b>revenue vs profit</b>. Below the charts, a per-person grid shows each person's monthly achievement, with empty months shown as a neutral dash rather than a zero.</p>
          <Eg>Before a one-to-one you open Trends, pick <b>Person A</b> from the compare dropdown, and see their last six months of achievement against the team line — a fair, factual basis for the conversation instead of a gut feeling.</Eg>
        </section>

        <section id="g-analytics" className="bk-guide-sec">
          <h2>Capacity · Performance · Profitability · Departments</h2>
          <p>Four lenses on the same month:</p>
          <Def term="Capacity">Booked work against what the team can absorb (each person's daily target × working days). Tells you whether you're over- or under-loaded before it becomes a problem.</Def>
          <Def term="Performance">Scores and ranks people on tasks — achievement, on-time rate, carry-forward — with no manual rating. People with no work assigned are left out so they aren't ranked unfairly.</Def>
          <Def term="Profitability">Attributes cost to each client by the <b>effort</b> spent on their work — each task carries a time-band (defaulted per deliverable, adjustable per task), salaries are split across clients by effort-hours, plus a share of overhead — set against their retainer to show margin per client.</Def>
          <Def term="Departments">Rolls all of the above up by team, so you can compare Design vs Marketing vs Development.</Def>
          <p>Each person has participation toggles deciding whether they feed <b>attendance</b>, <b>performance</b>, <b>capacity</b> and <b>salary cost</b> — so a founder or admin can be excluded from delivery leaderboards while still being on payroll.</p>
          <Eg>Profitability shows Client A is comfortably profitable but Client B is thin — most of the Design team's tasks last month went to Client B without a matching retainer. That's your cue to rebalance work or revisit the fee.</Eg>
        </section>

        <section id="g-clients" className="bk-guide-sec">
          <h2>Clients &amp; commitments</h2>
          <p>Each client has a monthly <b>retainer</b> and a set of <b>commitments</b> (how many of each deliverable they're owed per month). Only clients with status <b>Active</b> contribute to revenue and profitability; <b>On hold</b> clients are paused and excluded, and <b>Churned</b> clients stop counting after their close month.</p>
          <Flow steps={[{ t: "Onboard", c: "#1f6f43" }, { t: "Active (revise retainer any time)" }, { t: "On hold / Churned", c: "#b03a21" }]} />
          <h3>The actions on each client</h3>
          <Def term="Onboard">Add a new client with a start date, retainer, contact/owner and scope.</Def>
          <Def term="Revise retainer">Record a <b>dated</b> fee change. MRR and margins use the new figure only from its effective month — earlier months keep the old number, so history stays accurate.</Def>
          <Def term="Close">End a client as <b>Churned</b> with a date (revenue counts through that month, then stops and feeds churn metrics) or move them <b>On hold</b> to pause them without churning.</Def>
          <Def term="Monthly report">Generate a clean, client-facing "delivered vs committed" page you can print or send — each deliverable's committed quantity, what was delivered, what's in progress, and overall completion.</Def>
          <Eg>Client A agrees to raise their retainer effective the 1st of next month. You use <b>Revise retainer</b> dated to next month: this month's MRR and profit are unchanged, and next month they automatically reflect the higher fee. Meanwhile Client B goes quiet, so you set them <b>On hold</b> — they drop out of this month's revenue without being marked as lost.</Eg>
          <Tip><b>On hold vs Churned</b> matters for your numbers: On hold pauses a client (no revenue now, but they don't count against retention), while Churned records a genuine loss and feeds the churn rate. Use On hold for a temporary pause and Churned only when the client has actually left.</Tip>
        </section>

        <section id="g-team" className="bk-guide-sec">
          <h2>Team &amp; employee lifecycle</h2>
          <p>Open anyone's profile to manage their whole journey with the agency. Every change is written to an <b>activity log</b> on their profile, and salary changes keep a dated history.</p>
          <Flow steps={[{ t: "Onboarding", c: "#6b46e8" }, { t: "Active", c: "#1f6f43" }, { t: "Notice", c: "#b3791b" }, { t: "Exited", c: "#8794a4" }]} />
          <Def term="Onboarding">Add someone with a future join date and they stay out of capacity, performance and payroll until they actually start.</Def>
          <Def term="Revise salary">Records a dated salary change. Past payruns stay frozen at the old figure; future months use the new one from its effective date.</Def>
          <Def term="Begin exit">Set a last working day. The app shows a <b>full-and-final (F&amp;F) estimate</b>, keeps the person on payroll through that day, and automatically <b>pro-rates</b> their final payrun row for the part-month worked.</Def>
          <Def term="Mark exited / Re-hire">Finalise the departure, or bring a former team member back, all tracked in the log.</Def>
          <Eg>An employee resigns with a last working day on the 18th. You click <b>Begin exit</b>; their profile shows the F&amp;F estimate, and that month's payrun row is pro-rated to 18 of 30 days — pay and deductions scaled to match — and tagged "final settlement". From the following month they're off payroll automatically, with no manual cleanup.</Eg>
        </section>

        <section id="g-payroll" className="bk-guide-sec">
          <h2>Payroll</h2>
          <p>First, define your deduction <b>components</b> once in Settings → Payroll — each as a <b>fixed ₹</b> amount or a <b>percentage</b> of salary (PF, TDS, advances, and so on). Then set each person's values in their salary structure. A <b>payrun</b> is a snapshot: it captures everyone employed that month at their effective salary and resolves every deduction to a concrete rupee figure, so the run is a permanent record even if salaries change later.</p>
          <Flow steps={[{ t: "Draft" }, { t: "Approved", c: "#1f6feb" }, { t: "Paid", c: "#1f6f43" }, { t: "Payslip" }]} />
          <p>A run moves <b>Draft → Approved → Paid → closed</b>, with two deliberate guardrails: you can only <b>exclude</b> someone once the run is <b>approved</b> (so drafts can't quietly drop people), and a <b>payslip</b> is only issued once that person is marked <b>paid</b>. Every action — create, approve, exclude, mark paid, close — is written to an <b>immutable audit trail</b> on the run, stamped with who did it and when. Once approved or paid, the run's total becomes the salary figure used in Finances for that month.</p>
          <Eg>You create the month's run (Draft), approve it, then exclude a person on unpaid leave with a reason, mark everyone else paid, and close it. Each of those steps appears in the audit trail with your name and a timestamp, and payslips become available only for the people marked paid.</Eg>
          <Tip>Because a payrun is a <b>snapshot</b>, a salary change you make afterwards won't rewrite a run that's already approved or paid — that history stays intact. To reflect a correction in an existing run, edit that run directly; revising the salary only changes <b>future</b> months from its effective date.</Tip>
        </section>

        <section id="g-hiring" className="bk-guide-sec">
          <h2>Hiring simulator</h2>
          <p>A safe what-if planner. Add projected extra workload and planned hires per department and see the effect on utilization — before committing real money. It never touches live data; it's purely a model you can experiment with.</p>
          <Eg>You're weighing a new designer. In the simulator you add the expected Client A workload and one Design hire, and see utilization settle into a healthy band — confirming the hire is justified rather than guessed.</Eg>
        </section>

        <section id="g-finances" className="bk-guide-sec">
          <h2>Finances</h2>
          <p>Operating expenses and non-retainer revenue for the month. <b>Salaries flow in automatically</b> — live from active profiles, or from an approved/paid payrun once one exists for the month (the payrun then takes over). <b>Retainer revenue</b> comes from your active clients; add one-off project or website income here as other revenue. Together these drive the profit and margin you see on the Dashboard.</p>
          <Eg>Mid-month the figures use live salaries; once you approve the payrun, Finances switches to the exact payrun total for that month, and any one-off project fee you add as other revenue lifts the month's profit accordingly.</Eg>
        </section>

        <section id="g-settings" className="bk-guide-sec">
          <h2>Settings</h2>
          <p>The control room. Branding and theme; the reporting month and office hours; payroll components and pay schedule; approval rules; the department list; holidays and weekend days; and <b>role templates</b> that decide which modules each access level can open. <b>Clients</b>, <b>Deliverables</b> and <b>Finances</b> live here as tabs. Owners additionally manage role templates and default PINs.</p>
          <Eg>You give Managers access to Trends but not Payroll by editing the Manager role template — every current and future manager updates at once, without touching them one by one.</Eg>
        </section>

        <section id="g-notif" className="bk-guide-sec">
          <h2>Notifications &amp; tips</h2>
          <p>The <b>bell</b> in the top bar is role-aware — it surfaces only what you need to act on: items awaiting your approval, overdue tasks, a still-checked-in nudge at end of day, a payrun awaiting approval, an upcoming payday, people on notice. Each notification jumps you straight to the right screen.</p>
          <p>The <b>Tips</b> toggle turns the in-page guidance notes and the "what do these mean?" explainer panels on or off everywhere at once — handy once your team knows the app and wants a cleaner view.</p>
          <Eg>A manager opens the app to a bell badge of 3: two tasks awaiting approval and one teammate still checked in past logout. Clicking the first takes them straight to the Approvals queue.</Eg>
        </section>
      </div>
    </div>
  );
}

function Trends({ data, M }) {
  const [person, setPerson] = useState("");
  const ym = labelToYm(data.settings.currentMonth);
  const T = taskTrends(data, ym, 6);
  const active = data.employees.filter(isEmpActive);
  const sel = person && active.find((e) => e.name === person) ? person : (active[0] ? active[0].name : "");
  const cur = T.team[T.team.length - 1] || { ach: 0, util: 0 };
  const prev = T.team[T.team.length - 2] || { ach: 0, util: 0 };
  const achDelta = cur.ach - prev.ach;
  const achData = T.team.map((t, i) => ({ label: t.label, Team: Math.round(t.ach * 100), Person: T.perPerson[sel] ? Math.round(T.perPerson[sel][i].ach * 100) : 0 }));
  const utilData = T.team.map((t) => ({ label: t.label, Utilization: Math.round(t.util * 100) }));
  const fin = (M.trend || []).slice(-6).map((t) => ({ label: t.month, Revenue: t.revenue, Profit: t.profit }));
  const mrrData = T.months.map((mn) => ({ label: monthOf(mn), MRR: data.clients.reduce((s, c) => s + (clientActiveInMonth(c, mn) ? retainerAsOf(c, mn) : 0), 0) }));
  const tint = (a) => (a >= 0.8 ? "#e7f5ec" : a >= 0.5 ? "#fdf3e2" : a > 0 ? "#fbe9e4" : "#f1f4f8");
  const tintC = (a) => (a >= 0.8 ? "#1f6f43" : a >= 0.5 ? "#9a6510" : a > 0 ? "#b03a21" : "#9aa6b5");
  return <>
    <p className="bk-note bk-tip">How the agency is trending over the last 6 months — not just today. Achievement and utilization are computed from real task history; financials come from your monthly figures. Use the per-person view for reviews and 1:1s.</p>
    <div className="bk-grid-stats bk-stats4">
      <StatCard label="Team Achievement" value={fmtPct(cur.ach)} sub="this month" accent={cur.ach >= 0.8 ? "#2f8f5b" : "#d98c1f"} grad />
      <StatCard label="MoM Change" value={`${achDelta >= 0 ? "+" : "−"}${Math.abs(Math.round(achDelta * 100))} pts`} sub="vs last month" accent={achDelta >= 0 ? "#1f6f43" : "#c0392f"} />
      <StatCard label="Utilization" value={fmtPct(cur.util)} sub="assigned vs capacity" accent="#1f6feb" />
      <StatCard label="Active MRR" value={fmtINR(M.retainerRev)} sub={`${M.activeClientCount} clients`} accent="#1f6f43" grad />
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Achievement, month over month</h3><label className="bk-field bk-field-inline" style={{ maxWidth: 220, margin: 0 }}><span>Compare</span><select value={sel} onChange={(e) => setPerson(e.target.value)}>{active.map((e) => <option key={e.name}>{e.name}</option>)}</select></label></div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={achData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} unit="%" />
          <Tooltip formatter={(v) => v + "%"} /><Legend />
          <Line type="monotone" dataKey="Team" stroke="#1f6feb" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="Person" name={sel} stroke="#8a3b2c" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="5 3" />
        </LineChart>
      </ResponsiveContainer>
    </div>

    <div className="bk-grid-2">
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Capacity utilization</h3></div>
        <ResponsiveContainer width="100%" height={210}>
          <BarChart data={utilData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} unit="%" />
            <Tooltip formatter={(v) => v + "%"} /><ReferenceLine y={100} stroke="#c0392f" strokeDasharray="4 3" />
            <RBar dataKey="Utilization" radius={[5, 5, 0, 0]}>{utilData.map((d, i) => <Cell key={i} fill={d.Utilization >= 95 ? "#c0492f" : d.Utilization >= 80 ? "#d98c1f" : "#2f8f5b"} />)}</RBar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Recurring revenue (MRR)</h3></div>
        <ResponsiveContainer width="100%" height={210}>
          <AreaChart data={mrrData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <defs><linearGradient id="mrrG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1f6f43" stopOpacity={0.35} /><stop offset="100%" stopColor="#1f6f43" stopOpacity={0.03} /></linearGradient></defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} width={70} tickFormatter={(v) => "₹" + (v / 1000) + "k"} />
            <Tooltip formatter={(v) => fmtINR(v)} />
            <Area type="monotone" dataKey="MRR" stroke="#1f6f43" strokeWidth={2.5} fill="url(#mrrG)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Revenue &amp; profit</h3></div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={fin} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} width={70} tickFormatter={(v) => "₹" + Math.round(v / 1000) + "k"} />
          <Tooltip formatter={(v) => fmtINR(v)} /><Legend />
          <Line type="monotone" dataKey="Revenue" stroke="#1f6feb" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="Profit" stroke="#0a3d7a" strokeWidth={2.5} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head" style={{ padding: "14px 16px 0" }}><h3>Per-person achievement</h3></div>
      <table className="bk-table bk-read bk-trendtable">
        <thead><tr><th>Person</th>{T.months.map((mn) => <th key={mn} className="c">{monthOf(mn).split("-")[0]}</th>)}</tr></thead>
        <tbody>
          {active.map((e) => (
            <tr key={e.name}>
              <td><b>{e.name}</b><div className="bk-rownote">{e.dept}</div></td>
              {T.perPerson[e.name].map((p, i) => (
                <td key={i} className="c"><span className="bk-trendcell" style={{ background: tint(p.ach), color: tintC(p.ach) }} title={`${p.done}/${p.assigned} done`}>{p.assigned ? Math.round(p.ach * 100) + "%" : "—"}</span></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>;
}

function Dashboard({ M, data, go, goSettings, setSetting, canEdit, isOwner, role, name }) {
  const dash = Array.isArray(data.settings.dashboard) ? data.settings.dashboard : DASH_DEFAULT;
  const dashRoles = data.settings.dashRoles || {};
  const adminVis = Array.isArray(dashRoles.admin) ? dashRoles.admin : DASH_DEFAULT;
  const mgrVis = Array.isArray(dashRoles.manager) ? dashRoles.manager : DASH_DEFAULT;
  const canSee = (id) => isOwner ? true : (role === "admin" ? adminVis.includes(id) : role === "manager" ? mgrVis.includes(id) : true);
  const deptData = M.deptRows.filter((r) => r.cap > 0).map((r) => ({ name: r.dept.replace(" Management", "").replace(" Development", ""), util: Math.round(r.util * 100) }));
  const today = todayISO();
  const active = data.employees.filter((e) => isEmpActive(e));
  const T = M.taskTeam;
  const reportsToday = (data.reports || []).filter((r) => r.date === today).length;
  const teamTarget = active.reduce((s, e) => s + targetOfEmp(e, data.settings), 0);
  const week = lastNDates(7);
  const doneTrend = week.map((dt) => ({ day: dowShort(dt), done: data.tasks.filter((t) => t.due === dt && t.status === "Done").length, target: teamTarget }));

  const metricEls = {
    m_revenue: <StatCard label="Total Revenue" value={fmtINR(M.totalRevenue)} sub="Retainers + projects" accent="#1f6f43" grad big />,
    m_profit: <StatCard label="Net Profit" value={fmtINR(M.netProfit)} sub={fmtPct(M.margin) + " margin"} accent={M.netProfit >= 0 ? "#1f6f43" : "#b03a21"} grad big />,
    m_cost: <StatCard label="Operating Cost" value={fmtINR(M.totalExpenses)} sub={`Salaries ${fmtK(M.salaries)}`} />,
    m_clients: <StatCard label="Active Clients" value={M.activeClientCount} sub={`${data.clients.length} on record`} />,
    m_capacity: <StatCard label="Capacity Used" value={fmtPct(M.overallUtil)} sub={`${fmtNum(M.free)} task slots free`} accent="#d98c1f" />,
    m_tasks: <StatCard label="Tasks This Month" value={`${M.totalDone}/${M.totalAssigned}`} sub="done / assigned" />,
  };
  const quickEls = {
    q_today: <button className="bk-card bk-mini bk-clickable" onClick={() => go && go("tasks")}><ListChecks size={18} /><div><b>{T.noWork ? "—" : `${T.done}/${T.target}`}</b><span>{T.noWork ? "No tasks assigned today" : `Tasks done today (${fmtPct(T.achievement)})`}</span></div></button>,
    q_carry: <button className="bk-card bk-mini bk-clickable" onClick={() => go && go("tasks")}><ArrowRightLeft size={18} /><div><b>{T.carry}</b><span>Carry-forward open</span></div></button>,
    q_hit: <button className="bk-card bk-mini bk-clickable" onClick={() => go && go("tasks")}><CircleDot size={18} /><div><b>{T.metCount}/{T.people}</b><span>Hit target today</span></div></button>,
    q_reports: <button className="bk-card bk-mini bk-clickable" onClick={() => go && go("report")}><CalendarCheck size={18} /><div><b>{reportsToday}/{active.length}</b><span>Daily reports submitted</span></div></button>,
  };
  const chartEls = {
    c_revenue: card("Revenue & Net Profit Trend", <span className="bk-tag">3 months</span>,
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={M.trend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b829c" }} />
          <YAxis tickFormatter={(v) => "₹" + (v / 100000).toFixed(1) + "L"} tick={{ fontSize: 11, fill: "#6b829c" }} width={56} />
          <Tooltip {...TIP} formatter={(v) => fmtINR(v)} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#2f80ed" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="profit" name="Net Profit" stroke="#0a3d7a" strokeWidth={2.5} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>),
    c_tasks7: card("Tasks Completed — last 7 days", <span className="bk-tag">vs daily target</span>,
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={doneTrend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs><linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1f6feb" stopOpacity={0.35} /><stop offset="100%" stopColor="#1f6feb" stopOpacity={0.02} /></linearGradient></defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6b829c" }} />
          <YAxis tick={{ fontSize: 11, fill: "#6b829c" }} width={36} allowDecimals={false} />
          <Tooltip {...TIP} formatter={(v) => v + " tasks"} />
          <ReferenceLine y={teamTarget} stroke="#c0392f" strokeDasharray="4 4" />
          <Area type="monotone" dataKey="done" stroke="#1f6feb" strokeWidth={2.5} fill="url(#og)" />
        </AreaChart>
      </ResponsiveContainer>),
    c_deptutil: card("Department Utilization", <span className="bk-tag">vs capacity</span>,
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={deptData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#6b829c" }} interval={0} />
          <YAxis tickFormatter={(v) => v + "%"} tick={{ fontSize: 11, fill: "#6b829c" }} width={40} />
          <Tooltip {...TIP} formatter={(v) => v + "%"} />
          <ReferenceLine y={100} stroke="#c0392f" strokeDasharray="4 4" />
          <RBar dataKey="util" radius={[5, 5, 0, 0]}>
            {deptData.map((e, i) => <Cell key={i} fill={e.util >= 95 ? "#c0392f" : e.util >= 80 ? "#d98c1f" : "#2f8f5b"} />)}
          </RBar>
        </BarChart>
      </ResponsiveContainer>),
    p_watchlist: (
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Watchlist</h3></div>
        <ul className="bk-watch">
          <li><span>Most loaded employee</span><b>{M.loadedEmp}</b></li>
          <li><span>Most loaded department</span><b>{M.loadedDept}</b></li>
          <li><span>Most profitable client</span><b style={{ color: "#1f6f43" }}>{M.mostProfit}</b></li>
          <li><span>Least profitable client</span><b style={{ color: "#b03a21" }}>{M.leastProfit}</b></li>
          <li><span>Retainer revenue</span><b>{fmtINR(M.retainerRev)}</b></li>
          <li><span>Other revenue</span><b>{fmtINR(M.otherRev)}</b></li>
        </ul>
      </div>
    ),
  };
  const visible = dash.filter(canSee);
  const metricIds = visible.filter((id) => metricEls[id]);
  const quickIds = visible.filter((id) => quickEls[id]);
  const chartIds = visible.filter((id) => chartEls[id]);
  const empty = !metricIds.length && !quickIds.length && !chartIds.length;

  return (
    <>
      {metricIds.length > 0 && <div className={"bk-grid-stats" + (metricIds.length === 6 || metricIds.length === 3 ? " bk-stats3" : metricIds.length === 4 ? " bk-stats4" : "")}>{metricIds.map((id) => <React.Fragment key={id}>{metricEls[id]}</React.Fragment>)}</div>}
      {quickIds.length > 0 && <div className="bk-grid-people">{quickIds.map((id) => <React.Fragment key={id}>{quickEls[id]}</React.Fragment>)}</div>}
      {chartIds.length > 0 && <div className="bk-grid-2">{chartIds.map((id) => <React.Fragment key={id}>{chartEls[id]}</React.Fragment>)}</div>}
      {empty && <div className="bk-empty">Your dashboard is empty. {canEdit ? <>Add metrics, charts and panels from <b>Settings → Dashboard</b>.</> : "Ask an admin to set up the dashboard."}</div>}
    </>
  );
}

function CommitEditor({ client, data, M, delNames, cOnCell, cOnAdd, cOnDelete }) {
  const rows = data.commitments.map((c, oi) => ({ c, oi })).filter(({ c }) => c.client === client);
  return <div className="bk-commitpanel">
    <div className="bk-commit-head"><Package size={14} /> <b>{client}</b> — monthly commitments <span className="bk-tag">{rows.length}</span></div>
    {rows.length === 0 ? <div className="bk-empty">No commitments yet. Add what this client is owed each month.</div> : (
      <table className="bk-table bk-commit-table">
        <thead><tr><th style={{ width: "44%" }}>Deliverable</th><th style={{ width: "18%" }}>Monthly Qty</th><th style={{ width: "28%" }}>Department</th><th style={{ width: 44 }}></th></tr></thead>
        <tbody>{rows.map(({ c, oi }) => (
          <tr key={oi}>
            <td><select value={c.deliverable ?? ""} onChange={(e) => cOnCell(oi, "deliverable", e.target.value)}><option value="">—</option>{delNames.map((d) => <option key={d}>{d}</option>)}</select></td>
            <td><input type="number" value={c.qty ?? ""} onChange={(e) => cOnCell(oi, "qty", e.target.value === "" ? "" : +e.target.value)} /></td>
            <td className="bk-ro"><span>{M.delD[c.deliverable] || "—"}</span></td>
            <td className="bk-actcell"><button className="bk-icon-btn" title="Remove" onClick={() => cOnDelete(oi)}><Trash2 size={15} /></button></td>
          </tr>
        ))}</tbody>
      </table>
    )}
    <button className="bk-add bk-add-sm" onClick={() => cOnAdd(clone({ client, deliverable: delNames[0], qty: 1 }))}><Plus size={14} /> Add commitment</button>
  </div>;
}

function Clients({ data, M, onCell, onAdd, onDelete, cOnCell, cOnAdd, cOnDelete, delNames, clientLc }) {
  const [exp, setExp] = useState(null);
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null); // {kind:"onboard"} | {kind:"close", client}
  const clc = clientLc || {};
  const curYm = labelToYm(data.settings.currentMonth);
  const commitCount = (nm) => data.commitments.filter((c) => c.client === nm).length;
  const totalCommit = data.commitments.reduce((s, c) => s + (+c.qty || 0), 0);
  const view = data.clients.map((row, i) => ({ row, i })).filter(({ row }) => !q.trim() || (row.name || "").toLowerCase().includes(q.toLowerCase()));

  const cl = data.clients;
  const prevYm = (() => { let [y, m] = curYm.split("-").map(Number); m -= 1; if (m < 1) { m = 12; y--; } return `${y}-${String(m).padStart(2, "0")}`; })();
  const mrrOf = (ym) => cl.filter((c) => clientActiveInMonth(c, ym)).reduce((s, c) => s + retainerAsOf(c, ym), 0);
  const activeCl = cl.filter(isClientActive);
  const onHoldCl = cl.filter((c) => (c.status || "Active") === "On Hold");
  const churnedCl = cl.filter((c) => (c.status || "") === "Churned");
  const mrr = mrrOf(curYm);
  const mrrPrev = mrrOf(prevYm);
  const mrrDelta = mrr - mrrPrev;
  const lostMrr = churnedCl.reduce((s, c) => s + (+c.retainer || 0), 0);
  const newThis = cl.filter((c) => c.startDate && ymOf(c.startDate) === curYm);
  const churnedThis = churnedCl.filter((c) => c.closeDate && ymOf(c.closeDate) === curYm);
  const mb = (a, b) => { const pa = String(a).split("-").map(Number), pb = String(b).split("-").map(Number); return Math.max(0, (pb[0] - pa[0]) * 12 + (pb[1] - pa[1])) + 1; };
  const tenures = cl.filter((c) => c.startDate).map((c) => mb(ymOf(c.startDate), ymOf(c.closeDate || todayISO())));
  const avgTenure = tenures.length ? Math.round(tenures.reduce((a, b) => a + b, 0) / tenures.length) : 0;
  const denom = activeCl.length + churnedThis.length;
  const churnRate = denom ? churnedThis.length / denom : 0;

  return <>
    <div className="bk-grid-stats">
      <StatCard label="Active MRR" value={fmtINR(mrr)} sub={`${activeCl.length} active`} accent="#1f6f43" />
      <StatCard label="MRR Movement" value={`${mrrDelta >= 0 ? "+" : "−"}${fmtINR(Math.abs(mrrDelta))}`} sub="vs last month" accent={mrrDelta > 0 ? "#1f6f43" : mrrDelta < 0 ? "#c0392f" : "#6b829c"} />
      <StatCard label="New This Month" value={newThis.length} accent="#1f6feb" />
      <StatCard label="Churned This Month" value={churnedThis.length} sub={fmtPct(churnRate) + " churn"} accent={churnedThis.length ? "#c0392f" : "#2f8f5b"} />
      <StatCard label="MRR Lost" value={fmtINR(lostMrr)} sub={`${churnedCl.length} churned`} accent={lostMrr ? "#c0392f" : "#6b829c"} />
      <StatCard label="On Hold" value={onHoldCl.length} sub={fmtINR(onHoldCl.reduce((s, c) => s + (+c.retainer || 0), 0)) + " paused"} accent="#d98c1f" />
      <StatCard label="Avg Tenure" value={avgTenure + " mo"} accent="#6b46e8" />
    </div>
    <p className="bk-note bk-tip">Only <b>Active</b> clients contribute to retainer revenue & profitability. <b>Onboard</b> a client to set their start date & plan; <b>close</b> one (churn) with a date — revenue counts through the close month, then stops. <b>On hold</b> pauses revenue without ending the relationship. Use <b>Commitments</b> to manage what each client is owed monthly.</p>

    <div className="bk-card bk-tablewrap">
      <div className="bk-tabletools">
        <div className="bk-search"><input value={q} placeholder="Search clients…" onChange={(e) => setQ(e.target.value)} />{q && <button onClick={() => setQ("")}><X size={13} /></button>}</div>
        <button className="bk-login-btn bk-addtoggle" onClick={() => setModal({ kind: "onboard" })}><Plus size={15} /> Onboard client</button>
      </div>
      <table className="bk-table">
        <thead><tr>
          <th style={{ width: "22%" }}>Client</th>
          <th style={{ width: "14%" }}>Monthly Retainer</th>
          <th style={{ width: "17%" }}>Account Owner</th>
          <th style={{ width: "16%" }}>Scope</th>
          <th style={{ width: "12%" }}>Status</th>
          <th style={{ width: "120px" }}></th>
          <th style={{ width: 96 }}></th>
        </tr></thead>
        <tbody>
          {view.map(({ row, i }) => {
            const open = exp === row.name;
            const n = commitCount(row.name);
            const m = clientStatMeta(row.status || "Active");
            const st = row.status || "Active";
            return <React.Fragment key={i}>
              <tr className={open ? "bk-rowopen" : ""}>
                <td><input value={row.name ?? ""} onChange={(e) => onCell(i, "name", e.target.value)} /></td>
                <td><input type="number" value={row.retainer ?? ""} onChange={(e) => onCell(i, "retainer", e.target.value === "" ? "" : +e.target.value)} /></td>
                <td><input value={row.owner ?? ""} onChange={(e) => onCell(i, "owner", e.target.value)} /></td>
                <td><input value={row.scope ?? ""} onChange={(e) => onCell(i, "scope", e.target.value)} /></td>
                <td><span className="bk-lcpill" style={{ color: m.c, background: m.b }} title={st === "Churned" && row.closeDate ? `Closed ${row.closeDate}${row.closeReason ? " · " + row.closeReason : ""}` : (row.startDate ? `Since ${row.startDate}` : "")}>{st}{st === "Churned" && row.closeDate ? ` · ${row.closeDate}` : ""}</span></td>
                <td><button className={"bk-commitbtn" + (open ? " on" : "")} onClick={() => setExp(open ? null : row.name)}>{open ? <ChevronDown size={13} /> : <ChevronRight size={13} />} Commit.{n ? ` (${n})` : ""}</button></td>
                <td className="bk-actcell">
                  <button className="bk-icon-btn" title="Monthly delivery report (delivered vs committed)" onClick={() => openClientReport(data, row.name, curYm)}><ClipboardList size={14} /></button>
                  {clc.reviseRetainer && <button className="bk-icon-btn" title="Revise retainer (dated)" onClick={() => setModal({ kind: "revise", client: row })}><IndianRupee size={14} /></button>}
                  {clc.closeClient && (st === "Active"
                    ? <button className="bk-icon-btn" title="Close / pause client" onClick={() => setModal({ kind: "close", client: row })}><Ban size={14} /></button>
                    : <button className="bk-icon-btn" title="Re-activate client" onClick={() => clc.reopenClient(row.name)}><Undo2 size={14} /></button>)}
                  <button className="bk-icon-btn" title="Delete client" onClick={() => { if (confirm(`Delete ${row.name}? This removes the record entirely — to keep history, close them instead.`)) onDelete(i); }}><Trash2 size={15} /></button>
                </td>
              </tr>
              {open && <tr className="bk-subrow"><td colSpan={7}><CommitEditor client={row.name} data={data} M={M} delNames={delNames} cOnCell={cOnCell} cOnAdd={cOnAdd} cOnDelete={cOnDelete} /></td></tr>}
            </React.Fragment>;
          })}
        </tbody>
      </table>
      {view.length === 0 && <div className="bk-empty">No clients match "{q}".</div>}
    </div>

    {modal && modal.kind === "onboard" && <ClientOnboardModal data={data} onClose={() => setModal(null)} onSave={(o) => { clc.onboardClient ? clc.onboardClient(o) : onAdd(clone(o)); setModal(null); }} />}
    {modal && modal.kind === "close" && <ClientCloseModal client={modal.client} onClose={() => setModal(null)} onSave={(date, kind, reason) => { clc.closeClient(modal.client.name, date, kind, reason); setModal(null); }} />}
    {modal && modal.kind === "revise" && <ClientReviseModal client={modal.client} onClose={() => setModal(null)} onSave={(amount, date, reason) => { clc.reviseRetainer(modal.client.name, amount, date, reason); setModal(null); }} />}
  </>;
}

function ClientOnboardModal({ data, onClose, onSave }) {
  const [f, setF] = useState({ name: "", retainer: "", owner: "", scope: "", contact: "", startDate: todayISO() });
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const dup = data.clients.some((c) => (c.name || "").trim().toLowerCase() === f.name.trim().toLowerCase());
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal bk-modal-assign" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head"><b>Onboard a client</b><button className="bk-icon-btn" onClick={onClose} title="Close"><X size={16} /></button></div>
        <div className="bk-modal-body bk-modalform">
          <div className="bk-form-grid">
            <label className="bk-field"><span>Client name *</span><input value={f.name} placeholder="e.g. Acme Corp" onChange={(e) => set("name", e.target.value)} /></label>
            <label className="bk-field"><span>Monthly retainer</span><input type="number" value={f.retainer} placeholder="0" onChange={(e) => set("retainer", e.target.value)} /></label>
            <label className="bk-field"><span>Account owner</span><input value={f.owner} placeholder="Lead / POC name" onChange={(e) => set("owner", e.target.value)} /></label>
            <label className="bk-field"><span>Start date</span><input type="date" value={f.startDate} onChange={(e) => set("startDate", e.target.value)} /></label>
            <label className="bk-field"><span>Primary contact <em className="bk-optional">(optional)</em></span><input value={f.contact} placeholder="email / phone" onChange={(e) => set("contact", e.target.value)} /></label>
            <label className="bk-field"><span>Scope <em className="bk-optional">(optional)</em></span><input value={f.scope} placeholder="e.g. SMM, Design, Performance" onChange={(e) => set("scope", e.target.value)} /></label>
          </div>
          {dup && <p className="bk-note bk-note-warn" style={{ margin: "2px 0 8px" }}>A client named <b>{f.name}</b> already exists.</p>}
          <p className="bk-note" style={{ margin: "2px 0 0" }}>They start as <b>Active</b> from the start date and begin contributing retainer revenue that month. Add their monthly deliverables via <b>Commitments</b> next.</p>
        </div>
        <div className="bk-modal-foot">
          <button className="bk-minibtn" onClick={onClose}>Cancel</button>
          <button className="bk-login-btn bk-slipdl" disabled={!f.name.trim() || dup} onClick={() => onSave({ name: f.name.trim(), retainer: +f.retainer || 0, owner: f.owner.trim(), scope: f.scope.trim(), contact: f.contact.trim(), startDate: f.startDate })}><Check size={15} /> Onboard client</button>
        </div>
      </div>
    </div>
  );
}

function ClientReviseModal({ client, onClose, onSave }) {
  const [amount, setAmount] = useState(client.retainer || "");
  const [date, setDate] = useState(todayISO());
  const [reason, setReason] = useState("");
  const prev = +client.retainer || 0; const amt = +amount || 0;
  const hist = Array.isArray(client.retainerHistory) ? client.retainerHistory : [];
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal bk-modal-assign" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head"><b>Revise retainer — {client.name}</b><button className="bk-icon-btn" onClick={onClose} title="Close"><X size={16} /></button></div>
        <div className="bk-modal-body bk-modalform">
          <div className="bk-form-grid">
            <label className="bk-field"><span>New monthly retainer</span><input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
            <label className="bk-field"><span>Effective from</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
            <label className="bk-field"><span>Reason <em className="bk-optional">(optional)</em></span><input value={reason} placeholder="Upsell, downgrade, renegotiation…" onChange={(e) => setReason(e.target.value)} /></label>
          </div>
          <p className="bk-note" style={{ margin: "2px 0 8px" }}>Current <b>{fmtINR(prev)}</b> → New <b>{fmtINR(amt)}</b> ({amt >= prev ? "+" : "−"}{fmtINR(Math.abs(amt - prev))}/mo). Recorded with the effective month, so MRR and profitability reflect the change from <b>{monthOf(date)}</b> onward — earlier months keep the old figure.</p>
          {hist.length > 0 && <div className="bk-lchist"><div className="bk-lchist-h">Retainer history</div>{[...hist].reverse().map((h, i) => (<div key={i} className="bk-lchist-row"><span>{h.from}</span><b>{fmtINR(h.amount)}</b><small>{h.reason || ""}</small></div>))}</div>}
        </div>
        <div className="bk-modal-foot">
          <button className="bk-minibtn" onClick={onClose}>Cancel</button>
          <button className="bk-login-btn bk-slipdl" disabled={!amount || !date} onClick={() => onSave(+amount, date, reason)}><Check size={15} /> Apply revision</button>
        </div>
      </div>
    </div>
  );
}

function ClientCloseModal({ client, onClose, onSave }) {
  const [kind, setKind] = useState("Churned");
  const [date, setDate] = useState(todayISO());
  const [reason, setReason] = useState("");
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal bk-modal-assign" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head"><b>Close — {client.name}</b><button className="bk-icon-btn" onClick={onClose} title="Close"><X size={16} /></button></div>
        <div className="bk-modal-body bk-modalform">
          <div className="bk-form-grid">
            <label className="bk-field"><span>What's happening?</span><select value={kind} onChange={(e) => setKind(e.target.value)}><option value="Churned">Churned (closed for good)</option><option value="On Hold">On hold (paused)</option></select></label>
            {kind === "Churned" && <label className="bk-field"><span>Effective date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>}
            <label className="bk-field"><span>Reason <em className="bk-optional">(optional)</em></span><input value={reason} placeholder="e.g. budget cut, switched agency" onChange={(e) => setReason(e.target.value)} /></label>
          </div>
          <p className="bk-note" style={{ margin: "2px 0 0" }}>{kind === "Churned"
            ? <>Retainer (<b>{fmtINR(+client.retainer || 0)}</b>/mo) counts through <b>{monthOf(date)}</b>, then stops. Counts toward churn & MRR-lost. The record is kept for history; re-activate anytime.</>
            : <>Pauses <b>{client.name}</b> — retainer (<b>{fmtINR(+client.retainer || 0)}</b>/mo) stops counting now but the relationship stays open. Re-activate anytime.</>}</p>
        </div>
        <div className="bk-modal-foot">
          <button className="bk-minibtn" onClick={onClose}>Cancel</button>
          <button className="bk-login-btn bk-slipdl bk-dangerbtn" onClick={() => onSave(date, kind, reason)}><Ban size={15} /> {kind === "Churned" ? "Close client" : "Put on hold"}</button>
        </div>
      </div>
    </div>
  );
}

function EmployeeProfile({ data, M, name }) {
  const e = data.employees.find((x) => x.name === name);
  if (!e) return <div className="bk-card bk-panel"><div className="bk-empty">Select an employee to see their profile.</div></div>;
  const cap = M.capRows.find((r) => r.name === name);
  const perf = M.perfRows.find((r) => r.name === name);
  const tk = M.taskRows.find((r) => r.name === name);
  const target = targetOfEmp(e, data.settings);
  const myTasks = data.tasks.filter((t) => t.assignee === name);
  const myOpen = myTasks.filter((t) => t.status === "Open" || t.status === "In Progress").sort((a, b) => (a.due < b.due ? -1 : 1));
  const recentDone = myTasks.filter((t) => t.status === "Done").sort((a, b) => ((a.doneAt || a.due) < (b.doneAt || b.due) ? 1 : -1)).slice(0, 8);
  const week = lastNDates(7).map((d) => { const ev = evalTaskDay(data, name, d, data.settings, e); return { day: dowShort(d), pct: Math.round(ev.achievement * 100), done: ev.done, noWork: ev.noWork }; });
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const achColor = (p) => (p >= 90 ? "#2f8f5b" : p >= 60 ? "#d98c1f" : "#c0392f");

  return <>
    <div className="bk-profile-head">
      <div className="bk-avatar" style={{ background: DEPT_COLORS[e.dept] || "#1f6feb" }}>{initials}</div>
      <div className="bk-profile-id">
        <div className="bk-profile-name">{e.name} {e.status !== "Active" && <span className="bk-tag warn">{e.status}</span>}</div>
        <div className="bk-profile-meta">{e.role} · <span style={{ color: DEPT_COLORS[e.dept] }}>{e.dept}</span></div>
        <div className="bk-profile-sub">{e.email} · <b>{ROLE_LABEL[e.access] || "Employee"}</b> · daily target <b>{target}</b> task{target === 1 ? "" : "s"}</div>
      </div>
    </div>

    <div className="bk-grid-stats">
      <StatCard label="Today's Tasks" value={tk ? (tk.noWork ? "—" : `${tk.done}/${tk.target}`) : "—"} sub={tk ? (tk.noWork ? "no tasks assigned" : (tk.met ? "target met" : `${tk.openToday} open`)) : ""} accent={tk && tk.noWork ? "#6b829c" : (tk && tk.met ? "#2f8f5b" : "#1f6feb")} />
      <StatCard label="Achievement (today)" value={tk ? (tk.noWork ? "N/A" : fmtPct(tk.achievement)) : "—"} sub={tk && tk.noWork ? "nothing to do" : ""} accent={tk && !tk.noWork ? achColor(tk.achievement * 100) : "#6b829c"} />
      <StatCard label="Carry-Forward" value={tk ? tk.carry : 0} sub="from earlier days" accent={tk && tk.carry ? "#9a6510" : "#2f8f5b"} />
      <StatCard label="Extra Done" value={tk ? tk.extra : 0} sub="beyond target" accent="#1f6feb" />
      <StatCard label="Utilization" value={cap ? fmtPct(cap.util) : "—"} sub={cap ? `${cap.assigned}/${cap.capacity} tasks` : ""} accent={cap && cap.util > 1 ? "#c0392f" : "#d98c1f"} />
      <StatCard label="Achievement (mo)" value={perf ? fmtPct(perf.achievement) : "—"} sub={perf ? `${fmtPct(perf.onTime)} on-time` : ""} accent={perf && perf.achievement >= 0.8 ? "#1f6f43" : "#9a6510"} />
    </div>

    <div className="bk-grid-2">
      {card("7-day task achievement", <span className="bk-tag">{e.name.split(" ")[0]}</span>,
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={week} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6b829c" }} />
            <YAxis domain={[0, 100]} tickFormatter={(v) => v + "%"} tick={{ fontSize: 11, fill: "#6b829c" }} width={38} />
            <Tooltip {...TIP} formatter={(v) => v + "%"} />
            <RBar dataKey="pct" radius={[5, 5, 0, 0]}>{week.map((d, i) => <Cell key={i} fill={d.noWork ? "#dfe6ee" : achColor(d.pct)} />)}</RBar>
          </BarChart>
        </ResponsiveContainer>
      )}
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Open tasks</h3><span className="bk-tag">{myOpen.length}</span></div>
        {myOpen.length === 0 ? <div className="bk-empty">No open tasks.</div> : (
          <table className="bk-table bk-read bk-compact">
            <thead><tr><th>Deliverable</th><th>Client</th><th>Due</th><th>Status</th></tr></thead>
            <tbody>{myOpen.slice(0, 8).map((t) => (
              <tr key={t.id}><td><b>{taskLabel(t)}</b></td><td>{t.client || "—"}</td><td className="mono">{t.due ? prettyDate(t.due) : "—"}</td>
                <td><span className="bk-estat" style={{ background: (TASK_STATUS_COLOR[t.status] || "#7d93ad") + "22", color: TASK_STATUS_COLOR[t.status] || "#7d93ad" }}>{t.status}</span></td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Recently completed</h3><span className="bk-tag">last {recentDone.length}</span></div>
      {recentDone.length === 0 ? <div className="bk-empty">No completed tasks yet.</div> : (
        <table className="bk-table bk-read bk-compact">
          <thead><tr><th>Done</th><th>Deliverable</th><th>Client</th><th className="r">Qty</th><th>Priority</th></tr></thead>
          <tbody>{recentDone.map((t) => (
            <tr key={t.id}><td className="mono">{prettyDate(t.doneAt || t.due)}</td><td><b>{taskLabel(t)}</b></td><td>{t.client || "—"}</td>
              <td className="r mono">{t.quantity}</td><td style={{ color: TASK_PRIORITY_COLOR[t.priority], fontWeight: 600 }}>{t.priority}</td></tr>
          ))}</tbody>
        </table>
      )}
    </div>

    {(() => { const ar = M.attRows.find((r) => r.name === name); if (!ar) return null; return (
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Attendance</h3><span className="bk-tag">{M.ym} · to date</span></div>
        <div className="bk-attsummary">
          <div><span>Present rate</span><b style={{ color: "#2f8f5b" }}>{fmtPct(ar.presentPct)}</b></div>
          <div><span>Present days</span><b>{Math.round(ar.presentEquiv * 10) / 10} / {ar.workingDays}</b></div>
          <div><span>Half-days</span><b>{ar.half}</b></div>
          <div><span>WFH</span><b>{ar.wfh}</b></div>
          <div><span>Absent</span><b style={{ color: ar.absent ? "#c0392f" : "#2f8f5b" }}>{ar.absent}</b></div>
          <div><span>Late marks</span><b style={{ color: ar.late ? "#d98c1f" : "#6b829c" }}>{ar.late}</b></div>
          <div><span>Sick (ref)</span><b>{ar.sick}</b></div>
          <div><span>Paid (ref)</span><b>{ar.paid}</b></div>
        </div>
      </div>
    ); })()}
  </>;
}

function Employees({ data, M }) {
  const [sel, setSel] = useState((data.employees.find((e) => isEmpActive(e)) || data.employees[0] || {}).name || "");
  const [fDept, setFDept] = useState("");
  const [q, setQ] = useState("");
  const pickList = data.employees.filter((e) => !fDept || e.dept === fDept);
  const roster = data.employees.filter((e) => !q.trim() || [e.name, e.role, e.dept].some((x) => String(x || "").toLowerCase().includes(q.toLowerCase())));
  return <>
    <div className="bk-grid-stats">
      <StatCard label="Active Team" value={M.activeEmpCount} />
      <StatCard label="Monthly Payroll" value={fmtINR(M.salaries)} accent="#c0492f" />
      <StatCard label="Departments" value={data.departments.length} />
      <StatCard label="Avg Utilization" value={fmtPct(M.overallUtil)} accent="#d98c1f" />
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Employee profile</h3>
        <div className="bk-profilepick">
          <select value={fDept} onChange={(e) => setFDept(e.target.value)}><option value="">All departments</option>{data.departments.map((d) => <option key={d}>{d}</option>)}</select>
          <select value={sel} onChange={(e) => setSel(e.target.value)}>{pickList.map((e) => <option key={e.name} value={e.name}>{e.name}{e.status !== "Active" ? " (inactive)" : ""}</option>)}</select>
        </div>
      </div>
      <EmployeeProfile data={data} M={M} name={sel} />
    </div>

    <p className="bk-note bk-tip">This is a <b>read-only</b> view of the team. To add someone, or change a designation, department, daily target, salary, access level or PIN, head to <b>Users &amp; Roles</b>. Daily target falls back to the company default ({data.settings.defaultDailyTarget}) when left blank.</p>
    <div className="bk-card bk-tablewrap">
      <div className="bk-tabletools">
        <div className="bk-search"><input value={q} placeholder="Search team…" onChange={(e) => setQ(e.target.value)} />{q && <button onClick={() => setQ("")}><X size={13} /></button>}</div>
        <span className="bk-count">{roster.length} of {data.employees.length}</span>
      </div>
      <table className="bk-table bk-read">
        <thead><tr><th>Name</th><th>Department</th><th className="r">Daily Target</th><th className="r">Monthly Salary</th><th>Access</th><th>Status</th></tr></thead>
        <tbody>{roster.map((e) => (
          <tr key={e.name}>
            <td><b>{e.name}</b><div className="bk-rownote">{e.role}</div></td>
            <td><span className="bk-dept" style={{ color: DEPT_COLORS[e.dept] }}>{e.dept}</span></td>
            <td className="r mono">{targetOfEmp(e, data.settings)}</td>
            <td className="r mono">{fmtINR(e.salary || 0)}</td>
            <td><span className={"bk-rolebadge r-" + e.access}>{ROLE_LABEL[e.access] || "Employee"}</span></td>
            <td><span className="bk-estat" style={{ background: (isEmpActive(e) ? "#2f8f5b" : "#9a6510") + "22", color: isEmpActive(e) ? "#1f6f43" : "#9a6510" }}>{e.status}</span></td>
          </tr>
        ))}</tbody>
      </table>
      {roster.length === 0 && <div className="bk-empty">No team members match "{q}".</div>}
    </div>
  </>;
}

function Deliverables({ data, onCell, onAdd, onDelete }) {
  const cols = [
    { key: "name", label: "Deliverable", w: "24%" },
    { key: "dept", label: "Department", type: "select", options: data.departments, w: "20%" },
    { key: "effort", label: "Typical effort", type: "select", optional: true, blankLabel: "1–3 hrs (default)", options: EFFORT_BANDS.map((b) => ({ value: b.id, label: b.label })), w: "16%" },
    { key: "desc", label: "Description", w: "40%" },
  ];
  return <>
    <p className="bk-note bk-tip">The deliverable library is the menu of work types your team produces. Each one is a <b>category label</b> — pick it when creating a task or a client commitment. <b>Typical effort</b> sets a default time-band for tasks of this type, used to weight each client's cost by real effort (a person can adjust the band on any task when revisions make it longer or shorter). One task still counts as one toward a daily target regardless of type.</p>
    <DataTable rows={data.deliverables} columns={cols} onCell={onCell} onAdd={onAdd} onDelete={onDelete}
      blank={{ name: "New Deliverable", dept: data.departments[0], desc: "", effort: "s" }} />
  </>;
}

function Attendance({ data, M, empNames, setAttStatus, setAttTag, setAttTimes, clearAttendance }) {
  const S = data.settings;
  const today = todayISO();
  const [tab, setTab] = useState("grid");
  const [ym, setYm] = useState(M.ym);
  const [fDept, setFDept] = useState("");
  const [fStatus, setFStatus] = useState("");
  const [fTag, setFTag] = useState("");
  const [day, setDay] = useState(today);
  const [sel, setSel] = useState(null);
  const [range, setRange] = useState({ from: M.ym + "-01", to: today });
  const [sort, setSort] = useState({ key: "date", dir: -1 });
  const [fMiss, setFMiss] = useState(false);

  const attMap = M.attMap || {};
  const empOf = Object.fromEntries(data.employees.map((e) => [e.name, e]));
  const recFor = (emp, date) => (attMap[emp] && attMap[emp][date]) || null;
  const active = data.employees.filter((e) => isEmpActive(e) && (!fDept || e.dept === fDept));
  const depts = data.departments;
  const days = (() => { const [y, m] = ym.split("-").map(Number); const n = new Date(y, m, 0).getDate(); const o = []; for (let i = 1; i <= n; i++) o.push(`${ym}-${pad2(i)}`); return o; })();
  const monthLabel = (() => { const p = ym.split("-"); return `${MONF[+p[1] - 1]} ${p[0]}`; })();
  const shiftMonth = (dir) => { const [y, m] = ym.split("-").map(Number); const nd = new Date(y, m - 1 + dir, 1); setYm(`${nd.getFullYear()}-${pad2(nd.getMonth() + 1)}`); };

  const rows = M.attRows.filter((r) => !fDept || r.dept === fDept);
  const attByName = Object.fromEntries((M.attRows || []).map((r) => [r.name, r]));
  const teamPresentPct = rows.length ? rows.reduce((s, r) => s + r.presentPct, 0) / rows.length : 0;
  const totalPresentEquiv = rows.reduce((s, r) => s + r.presentEquiv, 0);
  const absentToday = isWorkingDay(today, S) ? active.filter((e) => attValue(recFor(e.name, today)) === 0).length : 0;
  const lateToday = active.filter((e) => isLate(recFor(e.name, today), S)).length;
  const avgIn = (() => { const ins = active.map((e) => recFor(e.name, today)).filter((r) => r && r.inTime).map((r) => r.inTime); if (!ins.length) return "—"; const mins = ins.map((t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; }); const a = Math.round(mins.reduce((s, x) => s + x, 0) / mins.length); return fmt12(`${pad2(Math.floor(a / 60))}:${pad2(a % 60)}`); })();
  const missList = (data.attendance || []).filter((r) => isMissingOut(r, today) && (!fDept || (empOf[r.employee] || {}).dept === fDept));
  const otToday = active.map((e) => ({ name: e.name, dept: e.dept, r: recFor(e.name, today) })).filter((x) => x.r && x.r.otIn);

  const cellInfo = (emp, date) => {
    if (isHolidayDay(date, S)) return { cls: "hol", letter: "", title: "Holiday: " + holidayName(date, S) };
    if (isWeekendCfg(date, S)) return { cls: "wknd", letter: "", title: "Weekend" };
    if (date > today) return { cls: "future", letter: "", title: "" };
    const r = recFor(emp, date);
    if (!r || r.status === "absent") return { cls: "absent", letter: "A", tag: r && r.tag, title: r && r.tag ? ATT_TAG_LABEL[r.tag] : "Absent" };
    const L = { present: "P", half: "H", wfh: "W" }[r.status] || "P";
    const miss = isMissingOut(r, today);
    return { cls: r.status, letter: L, late: isLate(r, S), miss, title: ATT_LABEL[r.status] + (r.inTime ? ` · in ${fmt12(r.inTime)}` : "") + (r.outTime ? ` · out ${fmt12(r.outTime)}` : (miss ? " · no check-out" : "")) + (isLate(r, S) ? " · late" : "") };
  };

  const rangeRecs = (data.attendance || []).filter((r) => r.date >= range.from && r.date <= range.to
    && (!fDept || (empOf[r.employee] || {}).dept === fDept)
    && (!fStatus || r.status === fStatus) && (!fTag || r.tag === fTag) && (!fMiss || isMissingOut(r, today)))
    .map((r) => ({ ...r, dept: (empOf[r.employee] || {}).dept || "", late: isLate(r, S) ? "Late" : "", hrs: r.hours || 0 }));
  const rangeSorted = applySort(rangeRecs, sort);

  return <>
    <p className="bk-note bk-tip">A self-reported attendance register — accurate as a record, but not tamper-proof (no device/GPS check). A working day with no check-in counts as <b>Absent</b>. Weekends &amp; holidays (set in Settings → Attendance) are never counted as absent. Sick / paid tags are <b>reference labels only</b> — they don't change any number.</p>
    <HelpPanel items={[
      { term: "Present / WFH", formula: "counts as 1", desc: "A full working day present (in office or work-from-home)." },
      { term: "Half-day", formula: "counts as 0.5", desc: "Half a working day present — counts as half toward capacity." },
      { term: "Absent", formula: "no check-in", desc: "A working day with no present mark. Reduces that person's worked capacity for the month." },
      { term: "Late / On-time", formula: "vs login time", desc: "Reference only — flags check-ins after the login time set in Settings. Changes no numbers." },
      { term: "Sick / Paid tag", formula: "reference label", desc: "An admin label on an absent day. The day stays absent everywhere; the tag is just for your records." },
    ]} />

    <div className="bk-grid-stats">
      <StatCard label="Present rate" value={fmtPct(teamPresentPct)} sub={`${monthLabel}, to date`} accent="#2f8f5b" />
      <StatCard label="Present days" value={fmtNum(Math.round(totalPresentEquiv * 10) / 10)} sub="team, this month" accent="#1f6feb" />
      <StatCard label="Absent today" value={absentToday} sub={isWorkingDay(today, S) ? "not checked in" : "non-working day"} accent={absentToday ? "#c0392f" : "#2f8f5b"} />
      <StatCard label="Late today" value={lateToday} sub="after login time" accent={lateToday ? "#d98c1f" : "#2f8f5b"} />
      <StatCard label="Missing out" value={missList.length} sub="forgot to check out" accent={missList.length ? "#d98c1f" : "#2f8f5b"} />
      <StatCard label="On overtime" value={otToday.length} sub={otToday.filter((x) => !x.r.otOut).length + " still working"} accent={otToday.length ? "#0b7a8c" : "#2f8f5b"} />
    </div>

    {otToday.length > 0 && (
      <div className="bk-card bk-panel bk-otadmin">
        <div className="bk-panel-head"><h3>Overtime check-ins today</h3><span className="bk-tag">{otToday.length}</span></div>
        <div className="bk-otadmin-list">
          {otToday.map((x) => {
            const ongoing = !x.r.otOut;
            return (
              <div key={x.name} className="bk-otadmin-row">
                <span className="bk-otadmin-name"><b>{x.name}</b><small style={{ color: DEPT_COLORS[x.dept] }}>{x.dept}</small></span>
                <span className="bk-otadmin-time"><Clock size={13} /> in {fmt12(x.r.otIn)}{x.r.otOut ? ` · out ${fmt12(x.r.otOut)}` : ""}</span>
                <span className={"bk-otadmin-state " + (ongoing ? "live" : "done")}>{ongoing ? "Working now" : "Ended"}</span>
              </div>
            );
          })}
        </div>
      </div>
    )}

    <div className="bk-segwrap bk-modetabs bk-bigtabs">
      <button className={"bk-segbtn" + (tab === "grid" ? " on" : "")} onClick={() => setTab("grid")}><CalendarDays size={16} /> Monthly grid</button>
      <button className={"bk-segbtn" + (tab === "daily" ? " on" : "")} onClick={() => setTab("daily")}><CalendarCheck size={16} /> Daily</button>
      <button className={"bk-segbtn" + (tab === "range" ? " on" : "")} onClick={() => setTab("range")}><ListChecks size={16} /> Date range</button>
    </div>

    <Filters>
      <select value={fDept} onChange={(e) => setFDept(e.target.value)}><option value="">All departments</option>{depts.map((d) => <option key={d}>{d}</option>)}</select>
      {tab === "range" && <><select value={fStatus} onChange={(e) => setFStatus(e.target.value)}><option value="">Any status</option>{ATT_STATUS.map((s) => <option key={s} value={s}>{ATT_LABEL[s]}</option>)}</select>
      <select value={fTag} onChange={(e) => setFTag(e.target.value)}><option value="">Any tag</option><option value="sick">Sick leave</option><option value="paid">Paid leave</option></select>
      <button className={"bk-segbtn" + (fMiss ? " on" : "")} onClick={() => setFMiss(!fMiss)}><AlertTriangle size={13} /> Missing check-out</button></>}
      {(fDept || fStatus || fTag || fMiss) && <button className="bk-clearbtn" onClick={() => { setFDept(""); setFStatus(""); setFTag(""); setFMiss(false); }}><X size={13} /> Clear</button>}
    </Filters>

    {tab === "grid" && (
      <div className="bk-card bk-tablewrap">
        <div className="bk-panel-head">
          <div className="bk-periodnav"><button onClick={() => shiftMonth(-1)}>‹</button><span className="bk-periodlabel">{monthLabel}</span><button onClick={() => shiftMonth(1)}>›</button></div>
          <span className="bk-attlegend"><i className="present" />Present <i className="half" />Half <i className="wfh" />WFH <i className="absent" />Absent <i className="hol" />Holiday/weekend</span>
        </div>
        <div className="bk-attgrid-scroll">
          <table className="bk-attgrid">
            <thead><tr><th className="bk-attname">Employee</th>{days.map((d) => { const dn = +d.split("-")[2]; const wk = isWeekendCfg(d, S) || isHolidayDay(d, S); return <th key={d} className={wk ? "off" : ""} title={holidayName(d, S)}>{dn}<span>{DOW_LABEL[dowOf(d)][0]}</span></th>; })}</tr></thead>
            <tbody>{active.map((e) => (
              <tr key={e.name}>
                <td className="bk-attname"><b>{e.name.split(" ")[0]}</b> <span className="bk-dept" style={{ color: DEPT_COLORS[e.dept] }}>{e.dept[0]}</span>{(() => { const ar = attByName[e.name]; return ar && (ar.late || ar.early) ? <div className="bk-attnamesub">{ar.late ? `${ar.late} late` : ""}{ar.late && ar.early ? " · " : ""}{ar.early ? `${ar.early} early` : ""}</div> : null; })()}</td>
                {days.map((d) => { const ci = cellInfo(e.name, d); const isSel = sel && sel.employee === e.name && sel.date === d; return (
                  <td key={d} className={"bk-attcell " + ci.cls + (isSel ? " sel" : "")} title={ci.title}
                    onClick={() => (ci.cls === "wknd" || ci.cls === "hol" || ci.cls === "future") ? null : setSel({ employee: e.name, date: d })}>
                    {ci.letter}{ci.tag && <span className="bk-tagdot" />}{ci.late && <span className="bk-latedot" />}{ci.miss && <span className="bk-missdot" />}
                  </td>
                ); })}
              </tr>
            ))}</tbody>
          </table>
        </div>
        {active.length === 0 && <div className="bk-empty">No employees in this department.</div>}
        {sel && (() => {
          const r = recFor(sel.employee, sel.date);
          const emp = empOf[sel.employee] || {};
          const status = r ? r.status : "absent";
          const ini = (sel.employee || "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
          const accent = DEPT_COLORS[emp.dept] || "#1f6feb";
          return (
          <div className="bk-attedit2">
            <div className="bk-ae-head">
              <div className="bk-ae-who">
                <span className="bk-ae-avatar" style={{ background: accent }}>{ini}</span>
                <div className="bk-ae-id"><b>{sel.employee}</b><span>{dowShort(sel.date)}, {prettyDate(sel.date)}{emp.dept ? " · " + emp.dept : ""}</span></div>
              </div>
              <span className="bk-ae-statuspill" style={{ color: ATT_COLOR[status], background: hexA(ATT_COLOR[status], 0.13) }}>{ATT_LABEL[status]}</span>
              <button className="bk-icon-btn bk-ae-close" onClick={() => setSel(null)}><X size={16} /></button>
            </div>

            <div className="bk-ae-section">
              <div className="bk-ae-label">Mark status</div>
              <div className="bk-ae-seg">
                {ATT_STATUS.map((s) => <button key={s} className={"bk-ae-segbtn " + s + (status === s ? " on" : "")} onClick={() => setAttStatus(sel.employee, sel.date, s)}>{ATT_LABEL[s]}</button>)}
              </div>
            </div>

            <div className="bk-ae-grid">
              <div className="bk-ae-tile">
                <div className="bk-ae-tilehd"><CalendarCheck size={13} /> Check-in</div>
                <TimeField value={r ? r.inTime || "" : ""} onChange={(v) => setAttTimes(sel.employee, sel.date, "inTime", v)} />
                {r && r.inTime
                  ? (isLate(r, S) ? <span className="bk-ae-flag late">Late · +{fmtMins(lateMins(r, S))} vs {S.loginTime || "10:00"}</span> : <span className="bk-ae-flag ok">On time</span>)
                  : <span className="bk-ae-flag none">Not recorded</span>}
              </div>
              <div className="bk-ae-tile">
                <div className="bk-ae-tilehd"><Clock size={13} /> Check-out</div>
                <TimeField value={r ? r.outTime || "" : ""} onChange={(v) => setAttTimes(sel.employee, sel.date, "outTime", v)} />
                {r && r.outTime
                  ? (isEarlyOut(r, S) ? <span className="bk-ae-flag early">Early · −{fmtMins(earlyMins(r, S))} vs {S.logoutTime || "19:00"}</span> : <span className="bk-ae-flag ok">On time</span>)
                  : <span className="bk-ae-flag none">Not recorded</span>}
              </div>
              <div className="bk-ae-tile bk-ae-hours">
                <div className="bk-ae-tilehd">Hours</div>
                <b>{r && r.hours ? r.hours : "—"}<small>{r && r.hours ? " h" : ""}</small></b>
                <span>{r && r.inTime && !r.outTime ? "in progress" : (r && r.hours ? "logged" : "no data")}</span>
              </div>
            </div>

            {status === "absent" && (
              <div className="bk-ae-section">
                <div className="bk-ae-label">Reason <em>(optional reference — changes no numbers)</em></div>
                <div className="bk-ae-seg">
                  <button className={"bk-ae-segbtn tag" + (r && r.tag === "sick" ? " on" : "")} onClick={() => setAttTag(sel.employee, sel.date, "sick")}>Sick leave</button>
                  <button className={"bk-ae-segbtn tag" + (r && r.tag === "paid" ? " on" : "")} onClick={() => setAttTag(sel.employee, sel.date, "paid")}>Paid leave</button>
                </div>
              </div>
            )}

            {r && r.note && <div className="bk-ae-note">Note: “{r.note}”{r.resolved ? " (employee added check-out)" : ""}</div>}
            <div className="bk-ae-foot">
              {r && r.markedBy ? <span className="bk-ae-meta">Last edited by {r.markedBy} · {fmtStamp(r.markedAt)}</span> : <span className="bk-ae-meta">No changes yet</span>}
              <button className="bk-ae-clear" onClick={() => clearAttendance(sel.employee, sel.date)}><Trash2 size={13} /> Clear day</button>
            </div>
          </div>
        ); })()}
      </div>
    )}

    {tab === "daily" && (
      <div className="bk-card bk-tablewrap">
        <div className="bk-panel-head">
          <div className="bk-periodnav"><button onClick={() => setDay(addDays(day, -1))}>‹</button><span className="bk-periodlabel">{dowShort(day)}, {prettyDate(day)}</span><button onClick={() => setDay(addDays(day, 1))}>›</button><button className="bk-todaybtn" onClick={() => setDay(today)}>Today</button></div>
          <label className="bk-field bk-field-inline"><span>Date</span><input type="date" value={day} onChange={(e) => setDay(e.target.value || today)} /></label>
        </div>
        {!isWorkingDay(day, S) ? <div className="bk-empty">{isHolidayDay(day, S) ? "Holiday: " + holidayName(day, S) : "Weekend"} — not a working day.</div> : (
          <table className="bk-table bk-read">
            <thead><tr><th>Employee</th><th>Department</th><th>Status</th><th>In</th><th>Out</th><th className="r">Hours</th><th>Late</th><th>Tag</th></tr></thead>
            <tbody>{active.map((e) => { const r = recFor(e.name, day); const st = r ? r.status : "absent"; return (
              <tr key={e.name}>
                <td><b>{e.name}</b></td>
                <td><span className="bk-dept" style={{ color: DEPT_COLORS[e.dept] }}>{e.dept}</span></td>
                <td><select className="bk-cellsel" style={{ color: ATT_COLOR[st], fontWeight: 600 }} value={st} onChange={(ev) => setAttStatus(e.name, day, ev.target.value)}>{ATT_STATUS.map((s) => <option key={s} value={s}>{ATT_LABEL[s]}</option>)}</select></td>
                <td><TimeField value={r ? r.inTime || "" : ""} onChange={(v) => setAttTimes(e.name, day, "inTime", v)} /></td>
                <td><TimeField value={r ? r.outTime || "" : ""} onChange={(v) => setAttTimes(e.name, day, "outTime", v)} /></td>
                <td className="r mono">{day === today && r && r.inTime && !r.outTime ? <LiveTimer from={r.inStamp} since={r.inTime} /> : isMissingOut(r, today) ? <b className="bk-missx">missing</b> : (r && r.hours ? r.hours + " h" : "—")}</td>
                <td>{r && r.inTime ? <>{isLate(r, S) ? <span style={{ color: "#d98c1f", fontWeight: 600 }}>Late +{fmtMins(lateMins(r, S))}</span> : <span style={{ color: "#2f8f5b" }}>On time</span>}{isEarlyOut(r, S) && <span style={{ color: "#c0392f", fontWeight: 600, marginLeft: 6 }}>Early −{fmtMins(earlyMins(r, S))}</span>}</> : "—"}</td>
                <td>{st === "absent" ? <select className="bk-cellsel" value={r && r.tag ? r.tag : ""} onChange={(ev) => ev.target.value ? setAttTag(e.name, day, ev.target.value) : clearAttendance(e.name, day)}><option value="">—</option><option value="sick">Sick leave</option><option value="paid">Paid leave</option></select> : "—"}</td>
              </tr>
            ); })}</tbody>
          </table>
        )}
      </div>
    )}

    {tab === "range" && (
      <div className="bk-card bk-tablewrap">
        <div className="bk-panel-head"><h3>Records</h3>
          <div className="bk-attrange"><label className="bk-field bk-field-inline"><span>From</span><input type="date" value={range.from} onChange={(e) => setRange({ ...range, from: e.target.value })} /></label>
          <label className="bk-field bk-field-inline"><span>To</span><input type="date" value={range.to} onChange={(e) => setRange({ ...range, to: e.target.value })} /></label></div>
        </div>
        {rangeSorted.length === 0 ? <div className="bk-empty">No marked records in this range. (Absent days have no record unless tagged or edited.)</div> : (
          <table className="bk-table bk-read">
            <thead><tr>
              <SortTh label="Date" k="date" sort={sort} setSort={setSort} />
              <SortTh label="Employee" k="employee" sort={sort} setSort={setSort} />
              <SortTh label="Department" k="dept" sort={sort} setSort={setSort} />
              <SortTh label="Status" k="status" sort={sort} setSort={setSort} />
              <th>In</th><th>Out</th><SortTh label="Hours" k="hrs" sort={sort} setSort={setSort} align="r" /><th>Late</th><th>Tag</th><th>Note</th>
            </tr></thead>
            <tbody>{rangeSorted.map((r) => (
              <tr key={r.id}>
                <td className="mono">{prettyDate(r.date)}</td>
                <td><b>{r.employee}</b></td>
                <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</span></td>
                <td style={{ color: ATT_COLOR[r.status], fontWeight: 600 }}>{ATT_LABEL[r.status]}</td>
                <td className="mono">{r.inTime ? fmt12(r.inTime) : "—"}</td>
                <td className="mono">{r.outTime ? fmt12(r.outTime) : (isMissingOut(r, today) ? <b className="bk-missx">missing</b> : "—")}</td>
                <td className="r mono">{r.hours || "—"}</td>
                <td>{r.late ? <span style={{ color: "#d98c1f", fontWeight: 600 }}>Late</span> : "—"}</td>
                <td>{r.tag ? <span className="bk-tag">{ATT_TAG_LABEL[r.tag]}</span> : "—"}</td>
                <td className="bk-notes">{r.note ? <span title={r.note}>{r.note.length > 22 ? r.note.slice(0, 22) + "…" : r.note}</span> : "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </div>
    )}
  </>;
}

function MyAttendance({ data, M, user, checkIn, checkOut, resolveCheckout, overtimeCheckIn, overtimeCheckOut, requestRecheckin, reportDone, go }) {
  const S = data.settings;
  const today = todayISO();
  const me = user.name;
  const rec = (M.attMap[me] && M.attMap[me][today]) || null;
  const working = isWorkingDay(today, S);
  const holiday = isHolidayDay(today, S);
  const mine = (data.attendance || []).filter((r) => r.employee === me).sort((a, b) => (a.date < b.date ? 1 : -1));
  const row = M.attRows.find((r) => r.name === me) || { present: 0, half: 0, wfh: 0, absent: 0, presentEquiv: 0, presentPct: 0, workingDays: 0, late: 0 };
  const checkedIn = rec && rec.inTime;
  const checkedOut = rec && rec.outTime;
  const late = isLate(rec, S);
  const [fix, setFix] = useState({});
  const setFixField = (date, k, v) => setFix((f) => ({ ...f, [date]: { ...(f[date] || {}), [k]: v } }));
  const submitFix = (date) => { const fv = fix[date] || {}; if (!fv.out || !fv.note || !fv.note.trim()) return; resolveCheckout(me, date, fv.out, fv.note.trim()); setFix((f) => { const n = { ...f }; delete n[date]; return n; }); };
  const missing = mine.filter((r) => isMissingOut(r, today)).sort((a, b) => (a.date < b.date ? -1 : 1));
  const [vm, setVm] = useState(M.ym);
  const shiftVM = (dir) => { const [y, m] = vm.split("-").map(Number); const nd = new Date(y, m - 1 + dir, 1); setVm(`${nd.getFullYear()}-${pad2(nd.getMonth() + 1)}`); };
  const vmLabel = `${MONF[+vm.split("-")[1] - 1]} ${vm.split("-")[0]}`;
  const histRecs = mine.filter((r) => ymOf(r.date) === vm);

  // timeline window (selected month)
  const monthRecs = mine.filter((r) => ymOf(r.date) === vm).sort((a, b) => (a.date < b.date ? -1 : 1));
  const ins = monthRecs.filter((r) => r.inTime).map((r) => minsOf(r.inTime));
  const outs = monthRecs.filter((r) => r.outTime).map((r) => minsOf(r.outTime));
  const loginM = minsOf(S.loginTime || "10:00"), logoutM = minsOf(S.logoutTime || "19:00");
  let winStart = Math.floor(Math.min(loginM - 60, ins.length ? Math.min(...ins) : loginM) / 60) * 60;
  let winEnd = Math.ceil(Math.max(logoutM + 120, outs.length ? Math.max(...outs) : logoutM) / 60) * 60;
  winStart = Math.max(0, winStart); winEnd = Math.min(24 * 60, winEnd);
  const span = Math.max(120, winEnd - winStart);
  const pct = (m) => Math.max(0, Math.min(100, ((m - winStart) / span) * 100));
  const ticks = []; for (let t = winStart; t <= winEnd; t += 120) ticks.push(t);
  const fmtHM = (m) => `${pad2(Math.floor(m / 60) % 24)}:${pad2(m % 60)}`;
  const nowM = (() => { const n = istDate(); return n.getHours() * 60 + n.getMinutes(); })();
  const segColor = { present: "#2f8f5b", wfh: "#1f6feb", half: "#d98c1f" };

  return <>
    <div className="bk-hello">
      <div><div className="bk-hello-hi">My attendance</div><div className="bk-hello-sub">{dowShort(today)}, {prettyDate(today)} · login time {fmt12(S.loginTime)} – {fmt12(S.logoutTime)}</div></div>
      <div className={"bk-hello-badge " + (checkedIn ? "done" : "todo")}>{!working ? (holiday ? "Holiday" : "Weekend") : checkedIn ? (late ? "Checked in · late" : "Checked in") : "Not checked in"}</div>
    </div>

    {!(working && nowM >= logoutM) && (<div className="bk-card bk-panel bk-checkin">
      {!working ? (() => {
        const inOTw = rec && rec.otIn && !rec.otOut;
        return (
          <div className="bk-checkin-main">
            <div className="bk-checkin-state">
              <div className="bk-checkin-big">{holiday ? <>Holiday{holidayName(today, S) ? " — " + holidayName(today, S) : ""}</> : "Weekend"} · day off</div>
              <div className="bk-checkin-sub">{inOTw ? <>In overtime since {fmt12(rec.otIn)} — tasks you finish now count for <b>today</b> and go for approval.</> : "No attendance needed. Working anyway? Check in as overtime so the tasks you finish today get counted."}</div>
            </div>
            {inOTw
              ? <button className="bk-login-btn bk-bigcheck out" onClick={() => overtimeCheckOut(me, today)}><Clock size={16} /> End overtime</button>
              : <button className="bk-login-btn bk-bigcheck" onClick={() => overtimeCheckIn(me, today)}><Clock size={17} /> Overtime check-in</button>}
          </div>
        );
      })() : (
        <div className="bk-checkin-main">
          <div className="bk-checkin-state">
            {!checkedIn && <><div className="bk-checkin-big">You haven't checked in yet</div><div className="bk-checkin-sub">Tap to mark yourself present for today.</div></>}
            {checkedIn && !checkedOut && <><div className="bk-checkin-big">Logged in <LiveTimer from={rec.inStamp} since={rec.inTime} className="bk-livebig" /> {late && <span className="bk-late">late</span>}</div><div className="bk-checkin-sub">{reportDone ? "Daily report submitted — you can check out whenever you're done." : "Submit your daily report before you can check out."}</div></>}
            {checkedIn && checkedOut && <><div className="bk-checkin-big">Done for today · {rec.hours} h</div><div className="bk-checkin-sub">In {fmt12(rec.inTime)} · Out {fmt12(rec.outTime)} {late ? "· checked in late" : "· on time"}</div></>}
          </div>
          {!checkedIn && <button className="bk-login-btn bk-bigcheck" onClick={() => checkIn(me, today)}><CalendarCheck size={17} /> Check in</button>}
          {checkedIn && !checkedOut && (reportDone
            ? <button className="bk-login-btn bk-bigcheck out" onClick={() => checkOut(me, today)}><Clock size={17} /> Check out</button>
            : <button className="bk-login-btn bk-bigcheck locked" onClick={() => go && go("myreport")}><Lock size={16} /> Submit report to check out</button>)}
          {checkedIn && checkedOut && <div className="bk-checkin-tick"><CheckCircle2 size={30} /></div>}
        </div>
      )}
    </div>)}

    {working && (() => {
      const inOT = rec && rec.otIn && !rec.otOut;
      const afterHours = nowM >= logoutM;
      const earlyOut = checkedOut && isEarlyOut(rec, S);
      const rePend = rec && rec.recheckin && rec.recheckin.status === "pending";
      const reRej = rec && rec.recheckin && rec.recheckin.status === "rejected";
      const showOT = inOT || afterHours;
      const showRe = earlyOut && nowM < logoutM;
      const canCheckout = afterHours && checkedIn && !checkedOut && !inOT;
      if (!showOT && !showRe && !reRej) return null;
      return (
        <div className="bk-card bk-panel bk-otpanel">
          <div className="bk-panel-head"><h3>Overtime &amp; re-check-in</h3></div>
          {inOT ? (
            <div className="bk-otrow">
              <div className="bk-otinfo"><b>In overtime since {fmt12(rec.otIn)}</b> <LiveTimer from={rec.otInStamp} since={rec.otIn} /><span className="bk-checkin-sub">Tasks you complete now are logged as overtime for <b>today</b> and sent for approval — whether finishing an existing task or an extra one.</span></div>
              <button className="bk-login-btn bk-bigcheck out" onClick={() => overtimeCheckOut(me, today)}><Clock size={16} /> End overtime</button>
            </div>
          ) : showOT ? (
            <div className="bk-otrow">
              <div className="bk-otinfo"><b>Office hours are over</b><span className="bk-checkin-sub">The day ended at {fmt12(S.logoutTime)}. Start an overtime session to log extra work for today — it goes for approval like any task.</span></div>
              <div className="bk-otactions">
                <button className="bk-login-btn bk-bigcheck" onClick={() => overtimeCheckIn(me, today)}><Clock size={16} /> Overtime check-in</button>
                {canCheckout && (reportDone
                  ? <button className="bk-minibtn bk-otsecondary" onClick={() => checkOut(me, today)}>Just check out</button>
                  : <button className="bk-minibtn bk-otsecondary" onClick={() => go && go("myreport")}>Submit report to check out</button>)}
              </div>
            </div>
          ) : null}
          {showRe && (rePend
            ? <div className="bk-otrow"><div className="bk-otinfo"><b>Re-check-in requested</b><span className="bk-checkin-sub">You left early at {fmt12(rec.outTime)}. Waiting for a senior to approve your return.</span></div></div>
            : <div className="bk-otrow"><div className="bk-otinfo"><b>Left early — back at work?</b><span className="bk-checkin-sub">You checked out at {fmt12(rec.outTime)}, before {fmt12(S.logoutTime)}. Returning during office hours needs approval.</span></div><button className="bk-login-btn bk-bigcheck" onClick={() => requestRecheckin(me, today)}><CalendarCheck size={16} /> Request re-check-in</button></div>)}
          {reRej && <div className="bk-checkin-sub" style={{ color: "#b03a21" }}>Your last re-check-in request was declined{rec.recheckin.reason ? `: ${rec.recheckin.reason}` : ""}.</div>}
        </div>
      );
    })()}

    {missing.length > 0 && (
      <div className="bk-card bk-panel bk-fixpanel">
        <div className="bk-panel-head"><h3>Missing check-outs</h3><span className="bk-tag warn">{missing.length}</span></div>
        <p className="bk-note">You checked in but never checked out on these days, so your hours are blank. Enter when you actually left and add a short note explaining why — your hours will then complete.</p>
        {missing.map((r) => { const fv = fix[r.date] || {}; const ok = fv.out && fv.note && fv.note.trim(); return (
          <div key={r.id} className="bk-fixrow">
            <div className="bk-fixday"><b>{prettyDate(r.date)}</b><span>checked in {fmt12(r.inTime)}</span></div>
            <label className="bk-field bk-field-inline"><span>Check-out</span><TimeField value={fv.out || ""} onChange={(v) => setFixField(r.date, "out", v)} /></label>
            <input className="bk-fixnote" placeholder="Why did you forget to check out? (required)" value={fv.note || ""} onChange={(e) => setFixField(r.date, "note", e.target.value)} />
            <button className="bk-login-btn" disabled={!ok} onClick={() => submitFix(r.date)}>Save</button>
          </div>
        ); })}
      </div>
    )}

    <div className="bk-grid-stats">
      <StatCard label="Present rate" value={fmtPct(row.presentPct)} sub="this month, to date" accent="#2f8f5b" />
      <StatCard label="Present days" value={fmtNum(Math.round(row.presentEquiv * 10) / 10)} sub={`of ${row.workingDays} working days`} accent="#1f6feb" />
      <StatCard label="Absent" value={row.absent} sub="this month" accent={row.absent ? "#c0392f" : "#2f8f5b"} />
      <StatCard label="Late marks" value={row.late} sub="reference only" accent={row.late ? "#d98c1f" : "#2f8f5b"} />
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>My timeline</h3>
        <div className="bk-periodnav"><button onClick={() => shiftVM(-1)}>‹</button><span className="bk-periodlabel">{vmLabel}</span><button onClick={() => shiftVM(1)}>›</button>{vm !== M.ym && <button className="bk-todaybtn" onClick={() => setVm(M.ym)}>This month</button>}</div>
      </div>
      {monthRecs.length === 0 ? <div className="bk-empty">No attendance in {vmLabel}.</div> : (
        <div className="bk-timeline">
          <div className="bk-tlaxis"><div className="bk-tldate" /><div className="bk-tltrack">{ticks.map((t) => <span key={t} className="bk-tltick" style={{ left: pct(t) + "%" }}>{fmtHM(t)}</span>)}</div><div className="bk-tlmeta" /></div>
          {monthRecs.map((r) => {
            const present = isPresentish(r); const inM = r.inTime ? minsOf(r.inTime) : null;
            const miss = isMissingOut(r, today); const open = present && r.inTime && !r.outTime && r.date === today;
            const outM = r.outTime ? minsOf(r.outTime) : (open ? Math.max(nowM, inM + 1) : (miss ? winEnd : null));
            const lateR = isLate(r, S);
            return (
              <div key={r.id} className="bk-tlrow">
                <div className="bk-tldate">{dowShort(r.date)} {+r.date.split("-")[2]}</div>
                <div className="bk-tltrack">
                  <div className="bk-tlband" style={{ left: pct(loginM) + "%", width: (pct(logoutM) - pct(loginM)) + "%" }} />
                  {present && inM != null && outM != null && (
                    <div className={"bk-tlbar" + (miss ? " miss" : "") + (open ? " open" : "")}
                      style={{ left: pct(inM) + "%", width: Math.max(1.5, pct(outM) - pct(inM)) + "%", background: miss ? undefined : segColor[r.status] }}
                      title={`${ATT_LABEL[r.status]} · in ${fmt12(r.inTime)}${r.outTime ? " · out " + fmt12(r.outTime) : (miss ? " · no check-out" : " · in progress")}`}>
                      {lateR && <span className="bk-tllate" />}
                    </div>
                  )}
                  {!present && <span className="bk-tlabsent">{r.tag ? ATT_TAG_LABEL[r.tag] : "Absent"}</span>}
                </div>
                <div className="bk-tlmeta">{present && r.inTime ? <>{fmt12(r.inTime)}<span>→</span>{r.outTime ? fmt12(r.outTime) : (miss ? <b className="bk-missx">missing</b> : (open ? "now" : "—"))}</> : "—"}</div>
              </div>
            );
          })}
          <div className="bk-tllegend"><i style={{ background: "#2f8f5b" }} />Present<i style={{ background: "#1f6feb" }} />WFH<i style={{ background: "#d98c1f" }} />Half<i className="band" />Expected hours</div>
        </div>
      )}
    </div>

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>My history</h3><span className="bk-tag">{vmLabel} · {histRecs.length} records</span></div>
      {histRecs.length === 0 ? <div className="bk-empty">No attendance in {vmLabel}.</div> : (
        <table className="bk-table bk-read">
          <thead><tr><th>Date</th><th>Status</th><th>In</th><th>Out</th><th className="r">Hours</th><th>Late</th><th>Tag</th><th>Note</th></tr></thead>
          <tbody>{histRecs.map((r) => (
            <tr key={r.id}>
              <td className="mono">{prettyDate(r.date)}</td>
              <td style={{ color: ATT_COLOR[r.status], fontWeight: 600 }}>{ATT_LABEL[r.status]}</td>
              <td className="mono">{r.inTime ? fmt12(r.inTime) : "—"}</td>
              <td className="mono">{r.outTime ? fmt12(r.outTime) : (isMissingOut(r, today) ? <b className="bk-missx">missing</b> : "—")}</td>
              <td className="r mono">{r.hours || "—"}</td>
              <td>{isLate(r, S) ? <span style={{ color: "#d98c1f", fontWeight: 600 }}>Late</span> : (r.inTime ? <span style={{ color: "#2f8f5b" }}>On time</span> : "—")}</td>
              <td>{r.tag ? <span className="bk-tag">{ATT_TAG_LABEL[r.tag]}</span> : "—"}</td>
              <td className="bk-notes">{r.note ? <span title={r.note}>{r.resolved ? "✎ " : ""}{r.note.length > 24 ? r.note.slice(0, 24) + "…" : r.note}</span> : "—"}</td>
            </tr>
          ))}</tbody>
        </table>
      )}
    </div>
  </>;
}

function triggerDownload(blob, name) {
  const url = URL.createObjectURL(blob); const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function exportCSV(name, headers, rows) {
  const esc = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
  triggerDownload(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }), name + ".csv");
}
function exportXLS(name, headers, rows) {
  const e = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const head = "<tr>" + headers.map((x) => `<th style="background:#0b2545;color:#fff">${e(x)}</th>`).join("") + "</tr>";
  const body = rows.map((r) => "<tr>" + r.map((c) => `<td>${e(c)}</td>`).join("") + "</tr>").join("");
  const html = `<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1">${head}${body}</table></body></html>`;
  triggerDownload(new Blob(["﻿" + html], { type: "application/vnd.ms-excel" }), name + ".xls");
}

const HELV_W = { " ": 278, "!": 278, '"': 355, "#": 556, "$": 556, "%": 889, "&": 667, "'": 191, "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278, ":": 278, ";": 278, "<": 584, "=": 584, ">": 584, "?": 556, "@": 1015, "[": 278, "\\": 278, "]": 278, "_": 556, "R": 722, "s": 500 };
const helvW = (str, size) => { let w = 0; for (const ch of String(str)) { w += (ch >= "0" && ch <= "9") ? 556 : (HELV_W[ch] != null ? HELV_W[ch] : (ch >= "a" && ch <= "z" ? 540 : 700)); } return (w / 1000) * size; };
const pdfEsc = (s) => String(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/[^\x20-\x7e]/g, "");
const hexRGB = (hex) => { const h = String(hex || "#2f80ed").replace("#", ""); return { r: parseInt(h.slice(0, 2), 16) / 255 || 0, g: parseInt(h.slice(2, 4), 16) / 255 || 0, b: parseInt(h.slice(4, 6), 16) / 255 || 0 }; };

const daysInMonthYM = (ym) => { const [y, m] = String(ym).split("-").map(Number); return new Date(y, m, 0).getDate(); };
// build a payrun row for an employee in a given month; pro-rates the final month if they exit during it
function buildPayrunRow(e, settings, month) {
  const dim = daysInMonthYM(month);
  const sal = salaryAsOf(e, month);
  const exitYm = e.exitDate ? ymOf(e.exitDate) : null;
  const isExitMonth = exitYm === month && (e.status === "Notice" || e.status === "Exited");
  const dom = isExitMonth ? Math.min(+String(e.exitDate).slice(8, 10) || dim, dim) : dim;
  const payable = isExitMonth ? Math.round(sal * dom / dim) : sal;
  const deductions = empDeductions(e, settings).map((c) => ({ id: uid(), name: c.name, amount: resolveDed(c, payable), type: c.type || "fixed", rate: +(c.value != null ? c.value : c.amount) || 0 }));
  return { employee: e.name, dept: e.dept, base: sal, payable, deductions, paidDays: dom, lopDays: dim - dom, note: isExitMonth ? `Final settlement — last working day ${e.exitDate}${e.settleDate ? `, settles ${e.settleDate}` : ""}` : "", paid: false, paidDate: "", exit: isExitMonth || false };
}
const fyStartYear = (ym) => { const [y, m] = String(ym).split("-").map(Number); return m >= 4 ? y : y - 1; };
function payslipYTD(data, ym, employee) {
  const fy = fyStartYear(ym);
  const inFY = (data.payruns || []).filter((p) => fyStartYear(p.month) === fy && p.month <= ym);
  let basic = 0, arrear = 0; const byDed = {};
  inFY.forEach((p) => {
    const row = p.rows.find((x) => x.employee === employee);
    if (!row) return;
    const b = +row.base || 0, pay = +row.payable || 0;
    basic += b; arrear += (pay - b);
    (Array.isArray(row.deductions) ? row.deductions : globalDeds(data.settings)).forEach((c) => { byDed[c.name || "Deduction"] = (byDed[c.name || "Deduction"] || 0) + (+c.amount || 0); });
  });
  return { basic, arrear, byDed };
}

function payslipPDFBytes(data, ym, r, jpeg) {
  const s = data.settings;
  const emp = (data.employees || []).find((e) => e.name === r.employee) || {};
  const deds = Array.isArray(r.deductions) ? r.deductions : globalDeds(s);
  const base = +r.base || 0, payable = +r.payable || 0, adj = payable - base;
  const dedTotal = deds.reduce((a, c) => a + (+c.amount || 0), 0);
  const net = payable - dedTotal;
  const label = monthOf(ym);
  const ytd = payslipYTD(data, ym, r.employee);
  const paidDays = r.paidDays != null && r.paidDays !== "" ? r.paidDays : daysInMonthYM(ym);
  const lop = r.lopDays != null && r.lopDays !== "" ? r.lopDays : 0;
  const ddmmyy = (iso) => { if (!iso) return "-"; const p = String(iso).split("-"); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso; };
  const money = (n) => "Rs. " + Number(Math.round((+n || 0) * 100) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const accent = s.themeFrom || "#2f80ed";
  const W = 595, H = 842, ops = [];
  const col = (hex) => { const c = hexRGB(hex); return `${c.r.toFixed(3)} ${c.g.toFixed(3)} ${c.b.toFixed(3)}`; };
  const rect = (x, y, w, h, hex) => ops.push(`${col(hex)} rg ${x} ${(H - y - h).toFixed(1)} ${w} ${h} re f`);
  const line = (x1, y1, x2, y2, hex, lw) => ops.push(`${col(hex)} RG ${lw || 1} w ${x1} ${(H - y1).toFixed(1)} m ${x2} ${(H - y2).toFixed(1)} l S`);
  const text = (x, y, str, size, bold, hex) => ops.push(`BT ${col(hex || "#2b3a4b")} rg /${bold ? "F2" : "F1"} ${size} Tf ${x.toFixed(1)} ${(H - y).toFixed(1)} Td (${pdfEsc(str)}) Tj ET`);
  const rtext = (xr, y, str, size, bold, hex) => text(xr - helvW(str, size), y, str, size, bold, hex);
  const M = 40;
  // logo
  let nameX = M;
  if (jpeg) { const dw = 52, dh = Math.max(18, Math.round(dw * jpeg.h / jpeg.w)); ops.push(`q ${dw} 0 0 ${dh} ${M} ${(H - 36 - dh).toFixed(1)} cm /Im0 Do Q`); nameX = M + dw + 14; }
  text(nameX, 56, (s.payroll && s.payroll.company) || s.company || "Company", 18, true, "#1c2b3a");
  text(nameX, 74, (s.payroll && s.payroll.address) || s.companyAddress || "", 9.5, false, "#7a8aa0");
  rtext(W - M, 50, "Payslip For the Month", 10, false, "#7a8aa0");
  rtext(W - M, 70, label, 14, true, "#1c2b3a");
  line(M, 92, W - M, 92, "#e6ebf1", 1);
  // employee summary
  let y = 124;
  text(M, y, "EMPLOYEE SUMMARY", 10, true, "#5a6b80"); y += 22;
  const sum = [["Employee Name", r.employee], ["Designation", emp.role || "-"], ["Employee ID", emp.empId || "-"], ["Date of Joining", ddmmyy(emp.joinDate)], ["Pay Period", label], ["Pay Date", ddmmyy(r.paidDate)]];
  sum.forEach(([k, v]) => { text(M, y, k, 10, false, "#7a8aa0"); text(M + 118, y, ": " + String(v), 10, false, "#1c2b3a"); y += 19; });
  // net box
  const nbx = 330, nbw = W - M - nbx, nby = 116;
  rect(nbx, nby, nbw, 52, "#effaf2"); rect(nbx, nby, 4, 52, "#2aa563");
  text(nbx + 16, nby + 26, money(net), 18, true, "#1c2b3a");
  text(nbx + 16, nby + 44, "Total Net Pay", 10, false, "#7a8aa0");
  line(nbx, nby + 64, nbx + nbw, nby + 64, "#dbe7df", 1);
  text(nbx + 16, nby + 82, "Paid Days", 10, false, "#7a8aa0"); text(nbx + nbw - 60, nby + 82, ": " + paidDays, 10, true, "#1c2b3a");
  text(nbx + 16, nby + 100, "LOP Days", 10, false, "#7a8aa0"); text(nbx + nbw - 60, nby + 100, ": " + lop, 10, true, "#1c2b3a");
  // bank / pan
  y = Math.max(y, nby + 120) + 6;
  line(M, y, W - M, y, "#e6ebf1", 1); y += 22;
  text(M, y, "Bank Account No", 10, false, "#7a8aa0"); text(M + 118, y, ": " + (emp.bank || "-"), 10, true, "#1c2b3a");
  text(320, y, "PAN", 10, false, "#7a8aa0"); text(360, y, ": " + (emp.pan || "-"), 10, true, "#1c2b3a");
  y += 16; line(M, y, W - M, y, "#e6ebf1", 1);
  // earnings / deductions table — two clean halves
  y += 28;
  const eName = M, eAmt = 200, eYtd = 292, divX = 300, dName = 312, dAmt = 458, dYtd = W - M; // 555
  const hdr = (yh) => { text(eName, yh, "EARNINGS", 8.5, true, "#5a6b80"); rtext(eAmt, yh, "AMOUNT", 8.5, true, "#5a6b80"); rtext(eYtd, yh, "YTD", 8.5, true, "#5a6b80"); text(dName, yh, "DEDUCTIONS", 8.5, true, "#5a6b80"); rtext(dAmt, yh, "AMOUNT", 8.5, true, "#5a6b80"); rtext(dYtd, yh, "YTD", 8.5, true, "#5a6b80"); };
  hdr(y);
  const earn = [["Basic", base, ytd.basic]]; if (adj !== 0 || ytd.arrear !== 0) earn.push(["Basic Arrear", adj, ytd.arrear]);
  const dd = deds.map((c) => [(c.type === "percent" && c.rate ? `${c.name || "Deduction"} (${c.rate}%)` : (c.name || "Deduction")), +c.amount || 0, ytd.byDed[c.name || "Deduction"] || 0]);
  const rowsN = Math.max(earn.length, dd.length, 1);
  y += 6; line(M, y, W - M, y, "#c5cedb", 0.6);
  const tableTop = y; y += 18;
  let yy = y;
  for (let i = 0; i < rowsN; i++) {
    if (earn[i]) { text(eName, yy, earn[i][0], 9, false, "#2b3a4b"); rtext(eAmt, yy, earn[i][1] === 0 && earn[i][0] === "Basic Arrear" ? "-" : money(earn[i][1]), 9, true, "#1c2b3a"); rtext(eYtd, yy, money(earn[i][2]), 9, false, "#7a8aa0"); }
    if (dd[i]) { text(dName, yy, dd[i][0], 9, false, "#2b3a4b"); rtext(dAmt, yy, money(dd[i][1]), 9, true, "#1c2b3a"); rtext(dYtd, yy, money(dd[i][2]), 9, false, "#7a8aa0"); }
    yy += 19;
  }
  line(divX, tableTop, divX, yy - 4, "#eef2f7", 0.6);
  yy += 2; line(M, yy, W - M, yy, "#e6ebf1", 0.6); yy += 8;
  rect(M, yy, W - 2 * M, 26, "#f6f8fb");
  text(eName + 8, yy + 17, "Gross Earnings", 9, true, "#1c2b3a"); rtext(eYtd, yy + 17, money(payable), 9, true, "#1c2b3a");
  text(dName, yy + 17, "Total Deductions", 9, true, "#1c2b3a"); rtext(dYtd, yy + 17, money(dedTotal), 9, true, "#1c2b3a");
  yy += 26 + 22;
  // total net payable
  ops.push(`${col("#d8eede")} RG 1 w ${M} ${(H - yy - 50).toFixed(1)} ${W - 2 * M} 50 re S`);
  rect(W - M - 160, yy, 160, 50, "#effaf2");
  text(M + 16, yy + 22, "TOTAL NET PAYABLE", 11, true, "#1c2b3a"); text(M + 16, yy + 39, "Gross Earnings - Total Deductions", 9, false, "#7a8aa0");
  rtext(W - M - 16, yy + 31, money(net), 16, true, "#1c2b3a");
  yy += 50 + 26;
  rtext(W - M, yy, "Amount In Words : Indian Rupee " + inWordsINR(net) + " Only", 10, false, "#5a6b80");
  text(M, 812, "-- This is a system-generated document. --", 9, false, "#9aa7b8");

  const content = ops.join("\n");
  const enc = new TextEncoder();
  const chunks = []; let len = 0;
  const push = (x) => { const u = typeof x === "string" ? enc.encode(x) : x; chunks.push(u); len += u.length; };
  const offset = [];
  const obj = (n, parts) => { offset[n] = len; push(`${n} 0 obj\n`); parts.forEach(push); push("\nendobj\n"); };
  const objCount = jpeg ? 7 : 6;
  const resources = `<</Font <</F1 5 0 R /F2 6 0 R>>${jpeg ? " /XObject <</Im0 7 0 R>>" : ""}>>`;
  push("%PDF-1.4\n");
  obj(1, ["<</Type /Catalog /Pages 2 0 R>>"]);
  obj(2, ["<</Type /Pages /Kids [3 0 R] /Count 1>>"]);
  obj(3, [`<</Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources ${resources} /Contents 4 0 R>>`]);
  const cbytes = enc.encode(content);
  obj(4, [`<</Length ${cbytes.length}>>\nstream\n`, cbytes, "\nendstream"]);
  obj(5, ["<</Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding>>"]);
  obj(6, ["<</Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding>>"]);
  if (jpeg) obj(7, [`<</Type /XObject /Subtype /Image /Width ${jpeg.w} /Height ${jpeg.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.bytes.length}>>\nstream\n`, jpeg.bytes, "\nendstream"]);
  const xref = len;
  let xr = `xref\n0 ${objCount + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objCount; i++) xr += String(offset[i]).padStart(10, "0") + " 00000 n \n";
  push(xr);
  push(`trailer\n<</Size ${objCount + 1} /Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`);
  const out = new Uint8Array(len); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; }
  return out;
}

function downloadPayslipPDF(data, ym, r) {
  const name = `Payslip-${r.employee.replace(/\s+/g, "_")}-${ym}.pdf`;
  const finish = (jpeg) => { try { triggerDownload(new Blob([payslipPDFBytes(data, ym, r, jpeg)], { type: "application/pdf" }), name); } catch (e) { triggerDownload(new Blob([payslipPDFBytes(data, ym, r, null)], { type: "application/pdf" }), name); } };
  const logo = (data.settings.payroll && data.settings.payroll.logo) || (data.settings && data.settings.logo) || LOGO;
  if (logo) {
    const img = new Image();
    img.onload = () => { try { const cv = document.createElement("canvas"); cv.width = img.naturalWidth || img.width; cv.height = img.naturalHeight || img.height; const ctx = cv.getContext("2d"); ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, cv.width, cv.height); ctx.drawImage(img, 0, 0); const durl = cv.toDataURL("image/jpeg", 0.92); const b64 = durl.split(",")[1]; const bin = atob(b64); const bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); finish({ bytes, w: cv.width, h: cv.height }); } catch (e) { finish(null); } };
    img.onerror = () => finish(null);
    img.src = logo;
  } else finish(null);
}

function payslipHTML(data, ym, r) {
  const s = data.settings;
  const emp = (data.employees || []).find((e) => e.name === r.employee) || {};
  const deds = Array.isArray(r.deductions) ? r.deductions : globalDeds(s);
  const base = +r.base || 0, payable = +r.payable || 0, adj = payable - base;
  const dedTotal = deds.reduce((a, c) => a + (+c.amount || 0), 0);
  const net = payable - dedTotal;
  const label = monthOf(ym);
  const ytd = payslipYTD(data, ym, r.employee);
  const paidDays = r.paidDays != null && r.paidDays !== "" ? r.paidDays : daysInMonthYM(ym);
  const lop = r.lopDays != null && r.lopDays !== "" ? r.lopDays : 0;
  const esc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const money = (n) => "&#8377;" + Number(Math.round((+n || 0) * 100) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const ddmmyy = (iso) => { if (!iso) return "-"; const p = String(iso).split("-"); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso; };
  const accent = s.themeFrom || "#2f80ed";
  const pay0 = s.payroll || {};
  const coName = pay0.company || s.company || "Company";
  const coAddr = pay0.address || s.companyAddress || "";
  const logo = pay0.logo || s.logo || LOGO;
  const hasArrear = adj !== 0 || ytd.arrear !== 0;
  const earn = [["Basic", money(base), money(ytd.basic)]];
  if (hasArrear) earn.push(["Basic Arrear", adj !== 0 ? money(adj) : "-", money(ytd.arrear)]);
  const ded = deds.length ? deds.map((c) => [esc(c.type === "percent" && c.rate ? `${c.name || "Deduction"} (${c.rate}%)` : (c.name || "Deduction")), money(c.amount), money(ytd.byDed[c.name || "Deduction"] || 0)]) : [];
  const n = Math.max(earn.length, ded.length, 1);
  let bodyRows = "";
  for (let i = 0; i < n; i++) {
    const e = earn[i], d = ded[i];
    bodyRows += `<tr>
      <td class="nm">${e ? e[0] : ""}</td><td class="amt">${e ? e[1] : ""}</td><td class="amt ytd">${e ? e[2] : ""}</td>
      <td class="nm dl">${d ? d[0] : ""}</td><td class="amt">${d ? d[1] : ""}</td><td class="amt ytd">${d ? d[2] : ""}</td>
    </tr>`;
  }
  return `<!doctype html><html><head><meta charset="utf-8"><title>Payslip ${esc(r.employee)} ${esc(label)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff}
body{font-family:'Segoe UI',Roboto,Arial,sans-serif;color:#2b3a4b;padding:34px 40px;font-size:13px;line-height:1.45}
.hd{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;padding-bottom:18px;border-bottom:1px solid #e6ebf1}
.brand{display:flex;align-items:center;gap:14px}
.brand img{width:62px;height:62px;object-fit:contain}
.brand .co{font-size:21px;font-weight:700;color:#1c2b3a}
.brand .addr{font-size:12px;color:#7a8aa0;margin-top:3px;max-width:260px}
.ttl{text-align:right}
.ttl span{font-size:12.5px;color:#7a8aa0}
.ttl b{display:block;font-size:17px;color:#1c2b3a;margin-top:3px}
.mid{display:flex;gap:24px;padding:24px 0 18px}
.summary{flex:1}
.sh{font-size:12px;font-weight:700;letter-spacing:.4px;color:#5a6b80;margin-bottom:12px}
.srow{display:flex;font-size:12.5px;margin-bottom:11px}
.srow span{color:#7a8aa0;width:130px;flex-shrink:0}
.srow i{font-style:normal;color:#7a8aa0;width:14px}
.srow b{color:#1c2b3a;font-weight:600}
.netbox{width:288px;flex-shrink:0;border:1px solid #d8eede;border-radius:8px;overflow:hidden;align-self:flex-start}
.nettop{padding:18px 20px;background:#effaf2;border-left:4px solid #2aa563}
.netamt{font-size:25px;font-weight:700;color:#1c2b3a}
.netlbl{font-size:12.5px;color:#7a8aa0;margin-top:2px}
.netbox .ndiv{height:1px;background:#e6ebf1;margin:0 18px;border-top:1px dashed #cfe6d8}
.nrow{display:flex;font-size:12.5px;padding:9px 20px}
.nrow span{color:#7a8aa0;flex:1}
.nrow i{font-style:normal;color:#7a8aa0;width:14px}
.nrow b{color:#1c2b3a;font-weight:600;width:60px;text-align:left}
.bankrow{display:flex;gap:24px;padding:16px 0;border-top:1px dashed #e0e6ee;border-bottom:1px dashed #e0e6ee;margin-bottom:18px}
.bankrow>div{display:flex;font-size:12.5px;flex:1}
.bankrow span{color:#7a8aa0;width:130px}
.bankrow i{font-style:normal;color:#7a8aa0;width:14px}
.bankrow b{color:#1c2b3a;font-weight:600}
table{width:100%;border-collapse:collapse;border:1px solid #e6ebf1;border-radius:8px;overflow:hidden}
thead th{font-size:11px;font-weight:700;letter-spacing:.4px;color:#5a6b80;text-align:left;padding:11px 14px;border-bottom:1px dotted #c5cedb}
thead th.amt{text-align:right}
td{padding:11px 14px;font-size:12.5px;border-bottom:1px solid #f1f4f8}
td.nm{color:#2b3a4b}
td.dl{border-left:1px solid #eef2f7}
td.amt{text-align:right;font-variant-numeric:tabular-nums;font-weight:600;color:#1c2b3a}
td.ytd{font-weight:400;color:#7a8aa0}
tfoot td{background:#f6f8fb;font-weight:700;color:#1c2b3a;border-top:1px solid #e6ebf1;border-bottom:none}
.totbox{display:flex;justify-content:space-between;align-items:center;margin-top:18px;border:1px solid #d8eede;border-radius:8px;overflow:hidden}
.totbox .l{padding:16px 18px}
.totbox .l b{font-size:13px;color:#1c2b3a;display:block}
.totbox .l span{font-size:11.5px;color:#7a8aa0}
.totbox .r{background:#effaf2;padding:18px 22px;font-size:18px;font-weight:700;color:#1c2b3a;align-self:stretch;display:flex;align-items:center}
.words{text-align:right;font-size:12.5px;color:#5a6b80;padding:16px 0;border-bottom:1px solid #e6ebf1}
.words b{color:#1c2b3a}
.ft{text-align:center;font-size:11px;color:#9aa7b8;padding-top:26px}
@media print{body{padding:18px 22px}}
</style></head><body>
<div class="hd">
  <div class="brand">${logo ? `<img src="${logo}" alt="">` : ""}<div><div class="co">${esc(coName)}</div><div class="addr">${esc(coAddr)}</div></div></div>
  <div class="ttl"><span>Payslip For the Month</span><b>${esc(label)}</b></div>
</div>
<div class="mid">
  <div class="summary">
    <div class="sh">EMPLOYEE SUMMARY</div>
    <div class="srow"><span>Employee Name</span><i>:</i><b>${esc(r.employee)}</b></div>
    <div class="srow"><span>Designation</span><i>:</i><b>${esc(emp.role || "-")}</b></div>
    <div class="srow"><span>Employee ID</span><i>:</i><b>${esc(emp.empId || "-")}</b></div>
    <div class="srow"><span>Date of Joining</span><i>:</i><b>${esc(ddmmyy(emp.joinDate))}</b></div>
    <div class="srow"><span>Pay Period</span><i>:</i><b>${esc(label)}</b></div>
    <div class="srow"><span>Pay Date</span><i>:</i><b>${esc(ddmmyy(r.paidDate))}</b></div>
  </div>
  <div class="netbox">
    <div class="nettop"><div class="netamt">${money(net)}</div><div class="netlbl">Total Net Pay</div></div>
    <div class="ndiv"></div>
    <div class="nrow"><span>Paid Days</span><i>:</i><b>${esc(paidDays)}</b></div>
    <div class="nrow"><span>LOP Days</span><i>:</i><b>${esc(lop)}</b></div>
  </div>
</div>
<div class="bankrow">
  <div><span>Bank Account No</span><i>:</i><b>${esc(emp.bank || "-")}</b></div>
  <div><span>PAN</span><i>:</i><b>${esc(emp.pan || "-")}</b></div>
</div>
<table>
  <thead><tr><th>EARNINGS</th><th class="amt">AMOUNT</th><th class="amt">YTD</th><th class="dl">DEDUCTIONS</th><th class="amt">AMOUNT</th><th class="amt">YTD</th></tr></thead>
  <tbody>${bodyRows}</tbody>
  <tfoot><tr><td class="nm">Gross Earnings</td><td class="amt">${money(payable)}</td><td></td><td class="nm dl">Total Deductions</td><td class="amt">${money(dedTotal)}</td><td></td></tr></tfoot>
</table>
<div class="totbox"><div class="l"><b>TOTAL NET PAYABLE</b><span>Gross Earnings - Total Deductions</span></div><div class="r">${money(net)}</div></div>
<div class="words"><b>Amount In Words :</b> Indian Rupee ${esc(inWordsINR(net))} Only</div>
<div class="ft">-- This is a system-generated document. --</div>
</body></html>`;
}

const REPORT_TYPES = [
  ["attlog", "Attendance — daily log"], ["attsummary", "Attendance — summary"],
  ["performance", "Performance"], ["capacity", "Capacity"], ["tasklog", "Task log"], ["profit", "Profitability"],
];

function ReportsView({ data, M }) {
  const today = todayISO();
  const S = data.settings;
  const [type, setType] = useState("attlog");
  const [from, setFrom] = useState(M.ym + "-01");
  const [to, setTo] = useState(today);
  const [fDept, setFDept] = useState("");
  const [fEmp, setFEmp] = useState("");
  const [fStatus, setFStatus] = useState("");
  const empOf = Object.fromEntries(data.employees.map((e) => [e.name, e]));
  const depts = data.departments;
  const empNames = data.employees.filter((e) => isEmpActive(e)).map((e) => e.name);
  const inDept = (name) => !fDept || (empOf[name] && empOf[name].dept === fDept);
  const matchEmp = (name) => !fEmp || name === fEmp;
  const dColor = (i) => ["#1f6feb", "#2f8f5b", "#d98c1f", "#7d3cff", "#c0392f", "#0b4ea2"][i % 6];

  let headers = [], rows = [], chart = [], chartLabel = "", suffix = "", usesRange = false, usesStatus = false, statusOpts = [], note = "", kpis = [];
  const avg = (arr, f) => arr.length ? arr.reduce((s, x) => s + f(x), 0) / arr.length : 0;

  if (type === "attlog") {
    usesRange = true; usesStatus = true; statusOpts = ATT_STATUS.map((s) => [s, ATT_LABEL[s]]);
    headers = ["Date", "Employee", "Department", "Status", "In", "Out", "Hours", "Late", "Missing", "Tag"];
    const recs = (data.attendance || []).filter((r) => r.date >= from && r.date <= to && inDept(r.employee) && matchEmp(r.employee) && (!fStatus || r.status === fStatus)).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    rows = recs.map((r) => [prettyDate(r.date), r.employee, (empOf[r.employee] || {}).dept || "", ATT_LABEL[r.status], r.inTime || "", r.outTime || "", r.hours || 0, isLate(r, S) ? "Late" : "", isMissingOut(r, today) ? "Yes" : "", r.tag ? ATT_TAG_LABEL[r.tag] : ""]);
    chart = ATT_STATUS.map((s) => ({ name: ATT_LABEL[s], v: recs.filter((r) => r.status === s).length })).filter((x) => x.v > 0);
    chartLabel = "Records by status"; note = `${prettyDate(from)} – ${prettyDate(to)} · ${rows.length} records`;
    kpis = [["Records", rows.length], ["Present", recs.filter((r) => isPresentish(r)).length, "", "#2f8f5b"], ["Late", recs.filter((r) => isLate(r, S)).length, "", "#d98c1f"], ["Missing check-out", recs.filter((r) => isMissingOut(r, today)).length, "reference", "#c0392f"]];
  } else if (type === "attsummary") {
    headers = ["Employee", "Department", "Present", "Half", "WFH", "Absent", "Late", "Missing", "Sick", "Paid", "Present %"];
    const rs = M.attRows.filter((r) => (!fDept || r.dept === fDept) && matchEmp(r.name));
    rows = rs.map((r) => [r.name, r.dept, r.present, r.half, r.wfh, r.absent, r.late, r.missOut, r.sick, r.paid, fmtPct(r.presentPct)]);
    chart = rs.map((r) => ({ name: r.name.split(" ")[0], v: Math.round(r.presentPct * 100) }));
    chartLabel = "Present %"; suffix = "%"; note = `Month to date · ${M.ym}`;
    kpis = [["Avg present", fmtPct(avg(rs, (r) => r.presentPct)), "", "#2f8f5b"], ["Total absent", rs.reduce((s, r) => s + r.absent, 0), "", "#c0392f"], ["Total late", rs.reduce((s, r) => s + r.late, 0), "", "#d98c1f"], ["Missing check-outs", rs.reduce((s, r) => s + r.missOut, 0), "reference", "#c0392f"]];
  } else if (type === "performance") {
    headers = ["Employee", "Department", "Target/day", "Capacity", "Assigned", "Done", "Completion", "On-time", "Achievement", "Carry", "Extra"];
    const rs = M.perfRows.filter((r) => (!fDept || r.dept === fDept) && matchEmp(r.name));
    rows = rs.map((r) => [r.name, r.dept, r.target, r.capacity, r.assigned, r.done, fmtPct(r.completion), fmtPct(r.onTime), fmtPct(r.achievement), r.carry, r.extra]);
    chart = rs.map((r) => ({ name: r.name.split(" ")[0], v: Math.round(r.achievement * 100) }));
    chartLabel = "Achievement %"; suffix = "%"; note = `Month · ${M.ym}`;
    kpis = [["Avg achievement", fmtPct(avg(rs, (r) => r.achievement)), "", "#2f8f5b"], ["Avg on-time", fmtPct(avg(rs, (r) => r.onTime)), "", "#1f6feb"], ["Total done", rs.reduce((s, r) => s + r.done, 0)], ["Total carry", rs.reduce((s, r) => s + r.carry, 0), "", "#c0392f"]];
  } else if (type === "capacity") {
    headers = ["Employee", "Department", "Capacity", "Assigned", "Done", "Booked %", "Utilized %", "Projected %", "Status"];
    const rs = M.capRows.filter((r) => (!fDept || r.dept === fDept) && matchEmp(r.name));
    rows = rs.map((r) => [r.name, r.dept, r.capacity, r.assigned, r.done, fmtPct(r.booked), fmtPct(r.utilizedActual), fmtPct(r.utilizedProjected), r.status]);
    chart = rs.map((r) => ({ name: r.name.split(" ")[0], v: Math.round(r.booked * 100) }));
    chartLabel = "Booked %"; suffix = "%"; note = `Month · ${M.ym}`;
    kpis = [["Avg booked", fmtPct(avg(rs, (r) => r.booked)), "", "#1f6feb"], ["Avg utilized", fmtPct(avg(rs, (r) => r.utilizedActual)), "", "#2f8f5b"], ["Over capacity", rs.filter((r) => r.booked >= 0.95).length, "people", "#c0392f"], ["Has room", rs.filter((r) => r.capacity > 0 && r.booked < 0.8).length, "people", "#2f8f5b"]];
  } else if (type === "tasklog") {
    usesRange = true; usesStatus = true; statusOpts = TASK_STATUS.map((s) => [s, s]);
    headers = ["Due", "Employee", "Department", "Deliverable", "Qty", "Client", "Type", "Status", "Done on"];
    const ts = (data.tasks || []).filter((t) => {
      const inR = (t.due && t.due >= from && t.due <= to) || (t.doneAt && t.doneAt >= from && t.doneAt <= to);
      return inR && inDept(t.assignee) && matchEmp(t.assignee) && (!fStatus || t.status === fStatus);
    }).sort((a, b) => ((a.due || "") < (b.due || "") ? 1 : -1));
    rows = ts.map((t) => [t.due ? prettyDate(t.due) : "—", t.assignee, (empOf[t.assignee] || {}).dept || "", t.deliverable, t.quantity, t.client || "", isMulti(t) ? "Multi-day" : "Normal", t.status, t.doneAt ? prettyDate(t.doneAt) : ""]);
    chart = TASK_STATUS.map((s) => ({ name: s, v: ts.filter((t) => t.status === s).length })).filter((x) => x.v > 0);
    chartLabel = "Tasks by status"; note = `${prettyDate(from)} – ${prettyDate(to)} · ${rows.length} tasks`;
    kpis = [["Tasks", ts.length], ["Done", ts.filter((t) => t.status === "Done").length, "", "#2f8f5b"], ["In progress", ts.filter((t) => t.status === "In Progress").length, "", "#1f6feb"], ["Blocked", ts.filter((t) => t.status === "Blocked").length, "", "#c0392f"]];
  } else if (type === "profit") {
    headers = ["Client", "Effort (h)", "Revenue", "Resource Cost", "Overhead", "Profit", "Margin"];
    const rs = M.profRows;
    rows = rs.map((r) => [r.name, (Math.round((r.hours || 0) * 10) / 10) + " h", fmtINR(r.revenue), fmtINR(r.resCost), fmtINR(r.overhead), fmtINR(r.profit), fmtPct(r.margin)]);
    chart = rs.map((r) => ({ name: r.name.length > 12 ? r.name.slice(0, 12) + "…" : r.name, v: Math.round(r.profit) }));
    chartLabel = "Profit by client"; note = `Month · ${M.ym}`;
    kpis = [["Revenue", fmtINR(rs.reduce((s, r) => s + r.revenue, 0)), "", "#1f6feb"], ["Resource cost", fmtINR(rs.reduce((s, r) => s + r.resCost, 0)), "", "#d98c1f"], ["Profit", fmtINR(rs.reduce((s, r) => s + r.profit, 0)), "", "#2f8f5b"], ["Avg margin", fmtPct(avg(rs, (r) => r.margin))]];
  }

  const label = (REPORT_TYPES.find((r) => r[0] === type) || [, ""])[1];
  const fileName = `BrandKatha ${label} ${today}`.replace(/[^\w \-—]/g, "");
  const doPrint = () => { try { window.print(); } catch (e) {} };

  return (
    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Reports</h3><span className="bk-tag">filter · view · export</span></div>
      <p className="bk-note bk-tip">Build a report, filter it, and download as Excel or CSV — or use Print to save a PDF. Attendance log and Task log support a date range; summary reports cover the current reporting month ({M.ym}).</p>

      <div className="bk-repcontrols">
        <label className="bk-field"><span>Report</span>
          <select value={type} onChange={(e) => setType(e.target.value)}>{REPORT_TYPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        </label>
        {usesRange && <><label className="bk-field"><span>From</span><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
          <label className="bk-field"><span>To</span><input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label></>}
        <label className="bk-field"><span>Department</span><select value={fDept} onChange={(e) => setFDept(e.target.value)}><option value="">All</option>{depts.map((d) => <option key={d}>{d}</option>)}</select></label>
        <label className="bk-field"><span>Employee</span><select value={fEmp} onChange={(e) => setFEmp(e.target.value)}><option value="">All</option>{empNames.map((n) => <option key={n}>{n}</option>)}</select></label>
        {usesStatus && <label className="bk-field"><span>Status</span><select value={fStatus} onChange={(e) => setFStatus(e.target.value)}><option value="">Any</option>{statusOpts.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>}
      </div>

      {usesRange && (
        <div className="bk-reppresets">
          <span>Quick range:</span>
          {[["month", "This month"], ["week", "This week"], ["last7", "Last 7 days"], ["last30", "Last 30 days"], ["prevmonth", "Last month"]].map(([k, l]) => (
            <button key={k} className="bk-presetbtn" onClick={() => {
              if (k === "month") { setFrom(M.ym + "-01"); setTo(today); }
              else if (k === "week") { setFrom(weekStartOf(today)); setTo(today); }
              else if (k === "last7") { setFrom(addDays(today, -6)); setTo(today); }
              else if (k === "last30") { setFrom(addDays(today, -29)); setTo(today); }
              else if (k === "prevmonth") { const pm = addMonthsIso(M.ym + "-01", -1); const [b, e] = monthBoundsOf(pm); setFrom(b); setTo(e); }
            }}>{l}</button>
          ))}
        </div>
      )}

      <div className="bk-reptools">
        <span className="bk-repnote">{note}</span>
        <div className="bk-repbtns">
          <button className="bk-expbtn" onClick={() => exportXLS(fileName, headers, rows)} disabled={!rows.length}><Download size={14} /> Excel</button>
          <button className="bk-expbtn" onClick={() => exportCSV(fileName, headers, rows)} disabled={!rows.length}><Download size={14} /> CSV</button>
          <button className="bk-expbtn" onClick={doPrint} disabled={!rows.length}><Printer size={14} /> Print / PDF</button>
        </div>
      </div>

      <div className="bk-report-print">
        <div className="bk-printhead"><b>{S.company || "Brand Katha"}</b> — {label}<span>{note}</span></div>
        {kpis.length > 0 && rows.length > 0 && (
          <div className="bk-grid-stats bk-repkpis">
            {kpis.map(([l, v, sub, accent], i) => <StatCard key={i} label={l} value={v} sub={sub || ""} accent={accent || "#0b2545"} />)}
          </div>
        )}
        {chart.length > 0 && (
          <div className="bk-repchart">
            <div className="bk-repchart-title">{chartLabel}</div>
            <ResponsiveContainer width="100%" height={Math.max(180, chart.length * 30)}>
              <BarChart data={chart} layout="vertical" margin={{ top: 4, right: 44, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e6ddd0" horizontal={false} />
                <XAxis type="number" tickFormatter={(v) => v + suffix} tick={{ fontSize: 11, fill: "#8a7a6a" }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#6b5d4f" }} width={90} />
                <Tooltip {...TIP} formatter={(v) => v + suffix} />
                <RBar dataKey="v" name={chartLabel} radius={[0, 5, 5, 0]} label={{ position: "right", fontSize: 11, fill: "#6b5d4f", formatter: (v) => v + suffix }}>{chart.map((e, i) => <Cell key={i} fill={dColor(i)} />)}</RBar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
        {rows.length === 0 ? <div className="bk-empty">No data for this report and filters.</div> : (
          <div className="bk-tablewrap" style={{ overflowX: "auto" }}>
            <table className="bk-table bk-read">
              <thead><tr>{headers.map((h, i) => <th key={h} className={i >= 2 && typeof rows[0][i] === "number" ? "r" : ""}>{h}</th>)}</tr></thead>
              <tbody>{rows.map((r, ri) => (
                <tr key={ri}>{r.map((c, ci) => <td key={ci} className={typeof c === "number" ? "r mono" : (ci === 0 ? "" : "")}>{ci === 0 || ci === 1 ? <b>{c}</b> : c}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function MissFlag({ n }) {
  if (!n) return null;
  return <span className="bk-missflag" title={`${n} missing check-out${n > 1 ? "s" : ""} this month — reference only, doesn't affect any number`}><AlertTriangle size={12} /> {n}</span>;
}

function TimeField({ value, onChange, className }) {
  const has = value && /^\d{1,2}:\d{2}$/.test(value);
  const h24 = has ? +value.split(":")[0] : "";
  const mn = has ? +value.split(":")[1] : "";
  const ampm = has ? (h24 < 12 ? "AM" : "PM") : "AM";
  const h12 = has ? (h24 % 12 === 0 ? 12 : h24 % 12) : "";
  const emit = (nh, nm, nap) => { if (nh === "" || nm === "") { if (nh === "" && nm === "") return; } const H = nh === "" ? 12 : nh; const M2 = nm === "" ? 0 : nm; let out = nap === "PM" ? (H % 12) + 12 : (H % 12); onChange(`${pad2(out)}:${pad2(M2)}`); };
  return (
    <span className={"bk-timefield " + (className || "")}>
      <select value={h12} onChange={(e) => emit(+e.target.value, mn, ampm)}><option value="" disabled>hh</option>{Array.from({ length: 12 }, (_, i) => i + 1).map((h) => <option key={h} value={h}>{pad2(h)}</option>)}</select>
      <b>:</b>
      <select value={mn} onChange={(e) => emit(h12, +e.target.value, ampm)}><option value="" disabled>mm</option>{Array.from({ length: 60 }, (_, i) => i).map((m) => <option key={m} value={m}>{pad2(m)}</option>)}</select>
      <select value={ampm} onChange={(e) => emit(h12, mn, e.target.value)}><option>AM</option><option>PM</option></select>
    </span>
  );
}

function LiveTimer({ since, from, className }) {
  const [, tick] = useState(0);
  useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(id); }, []);
  let secs;
  if (from) {
    secs = Math.floor((Date.now() - from) / 1000); // exact elapsed since the check-in click
    if (secs < 0) secs = 0;
    if (secs > 24 * 3600) secs = 24 * 3600;
  } else {
    if (!since) return null;
    const now = istDate();
    const [h, m] = since.split(":").map(Number);
    const maxSecs = 24 * 3600 - (h * 3600 + m * 60); // never run past midnight of the check-in day
    secs = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) - (h * 3600 + m * 60);
    if (secs < 0 || secs > maxSecs) secs = maxSecs;
  }
  const hh = Math.floor(secs / 3600), mm = Math.floor((secs % 3600) / 60), ss = secs % 60;
  return <span className={className || "bk-livetimer"}>{pad2(hh)}:{pad2(mm)}:{pad2(ss)}</span>;
}

function HelpPanel({ items }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bk-help">
      <button className={"bk-help-toggle" + (open ? " on" : "")} onClick={() => setOpen(!open)}>
        <Info size={15} /> What do these mean?
        {open ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
      </button>
      {open && (
        <div className="bk-help-body">
          {items.map((it, i) => (
            <div key={i} className="bk-help-item">
              <div className="bk-help-term"><b>{it.term}</b>{it.formula && <code className="bk-help-formula">{it.formula}</code>}</div>
              <div className="bk-help-desc">{it.desc}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Capacity({ M }) {
  const [fDept, setFDept] = useState("");
  const missBy = Object.fromEntries(M.attRows.map((r) => [r.name, r.missOut]));
  const [sort, setSort] = useState({ key: "booked", dir: -1 });
  const mp = M.monthProgress || { elapsedWD: 0, totalWD: 0, frac: 0 };
  const early = mp.frac < 0.23; // before ~day 5 of the month → projection is low-confidence
  const depts = [...new Set(M.capRows.map((r) => r.dept))];
  const filtered = M.capRows.filter((r) => !fDept || r.dept === fDept);
  const rows = applySort(filtered, sort);
  const chart = filtered.filter((r) => r.capacity > 0).map((r) => ({ name: r.name.split(" ")[0], util: Math.round(r.booked * 100) }));
  const overloaded = M.capRows.filter((r) => r.booked >= 0.95).length;
  const roomy = M.capRows.filter((r) => r.capacity > 0 && r.booked < 0.8).length;
  const deptRoll = M.deptRows.filter((r) => r.cap > 0 || r.head > 0);
  const teamProjDone = M.capRows.reduce((s, r) => s + r.projectedDone, 0);
  const teamActual = M.totalCap > 0 ? M.totalDone / M.totalCap : 0;
  const teamProjected = M.totalCap > 0 ? teamProjDone / M.totalCap : 0;
  const uColor = (u) => (u >= 0.95 ? "#c0492f" : u >= 0.8 ? "#d98c1f" : "#2f8f5b");
  const capWith = M.capRows.filter((r) => r.capacity > 0);
  const mostLoaded = [...capWith].sort((a, b) => b.booked - a.booked)[0];
  let mostFree = [...capWith].sort((a, b) => b.free - a.free || a.booked - b.booked)[0];
  if (mostFree && mostLoaded && mostFree.name === mostLoaded.name && capWith.length > 1) mostFree = [...capWith].filter((r) => r.name !== mostLoaded.name).sort((a, b) => b.free - a.free)[0];

  return <>
    <p className="bk-note bk-tip"><b>Capacity</b> = daily target × {M.wd} working days (the ceiling), <b>reduced for any days a person was absent</b> — so time off doesn't unfairly inflate or deflate their numbers. <b>Booked</b> = tasks assigned ÷ capacity — how full the plan is (this drives the status). <b>Utilized</b> = tasks done ÷ capacity, as of today. <b>Projected</b> blends current pace with what's booked to estimate month-end — it leans on the plan early and on real pace as the month fills in.</p>
    <HelpPanel items={[
      { term: "Capacity", formula: "target × working days", desc: "The most tasks this person can take on this month — the ceiling everything is measured against." },
      { term: "Booked", formula: "assigned ÷ capacity", desc: "How full their plan is right now. This is the \"can I give them more work?\" number, and it sets the status colour." },
      { term: "Utilized (today)", formula: "done ÷ capacity", desc: "How much of their capacity they've actually delivered so far this month. Climbs as the month runs." },
      { term: "Projected", formula: "pace + plan blend", desc: "Estimated month-end utilization. Leans on the plan early in the month, on real pace later. Greyed out while it's still low-confidence." },
      { term: "Free", formula: "capacity − assigned", desc: "Unbooked tasks still assignable this month." },
      { term: "Status", formula: "from Booked", desc: "Green = room to spare, amber = nearly full, red = over capacity." },
    ]} />

    <div className="bk-monthbar">
      <div className="bk-monthbar-info"><CalendarDays size={16} /> Working day <b>{mp.elapsedWD}</b> of <b>{mp.totalWD}</b> · {M.ym}</div>
      <div className="bk-monthbar-track"><div className="bk-monthbar-fill" style={{ width: Math.round(mp.frac * 100) + "%" }} /></div>
      <div className="bk-monthbar-pct">{fmtPct(mp.frac)} of month elapsed{early ? " · projections firming up" : ""}</div>
    </div>

    <div className="bk-grid-stats bk-stats4">
      <StatCard label="Booked" value={fmtPct(M.overallUtil)} sub={`${fmtNum(M.totalAssigned)} / ${fmtNum(M.totalCap)} tasks`} accent={uColor(M.overallUtil)} />
      <StatCard label="Utilized (today)" value={fmtPct(teamActual)} sub={`${fmtNum(M.totalDone)} done so far`} accent="#1f6feb" />
      <StatCard label="Projected month-end" value={fmtPct(teamProjected)} sub={early ? "early — low confidence" : "at current pace + plan"} accent={early ? "#9fb0c4" : uColor(teamProjected)} />
      <StatCard label="Free Capacity" value={fmtNum(M.free) + " tasks"} sub="assignable now" accent="#1f6f43" />
    </div>

    {mostLoaded && (
      <div className="bk-grid-2">
        <div className="bk-card bk-perfcall load">
          <div className="bk-perfcall-ic"><Gauge size={22} /></div>
          <div><div className="bk-perfcall-lbl">Most loaded · {M.ym}</div><div className="bk-perfcall-name">{mostLoaded.name}</div>
            <div className="bk-perfcall-sub">{fmtPct(mostLoaded.booked)} booked · {fmtNum(mostLoaded.assigned)}/{fmtNum(mostLoaded.capacity)} tasks · {fmtNum(mostLoaded.free)} free</div></div>
        </div>
        {mostFree && <div className="bk-card bk-perfcall freecard">
          <div className="bk-perfcall-ic"><Sparkles size={22} /></div>
          <div><div className="bk-perfcall-lbl">Most availability</div><div className="bk-perfcall-name">{mostFree.name}</div>
            <div className="bk-perfcall-sub">{fmtNum(mostFree.free)} free slots · {fmtPct(mostFree.booked)} booked · room for more</div></div>
        </div>}
      </div>
    )}

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Department capacity</h3><span className="bk-tag">booked · {M.ym}</span></div>
      <table className="bk-table bk-read">
        <thead><tr><th>Department</th><th className="r">Headcount</th><th className="r">Capacity</th><th className="r">Assigned</th><th className="r">Done</th><th className="r">Free</th><th>Booked</th></tr></thead>
        <tbody>{deptRoll.map((r) => (
          <tr key={r.dept}>
            <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</span></td>
            <td className="r mono">{r.head}</td>
            <td className="r mono">{fmtNum(r.cap)}</td>
            <td className="r mono">{fmtNum(r.assigned)}</td>
            <td className="r mono">{fmtNum(r.done)}</td>
            <td className="r mono" style={{ color: r.cap - r.assigned < 0 ? "#b03a21" : "#1f6f43" }}>{fmtNum(Math.max(r.cap - r.assigned, 0))}</td>
            <td><div className="bk-util"><Bar value={r.util} max={1.2} color={uColor(r.util)} /><span className="mono">{r.cap > 0 ? fmtPct(r.util) : "—"}</span></div></td>
          </tr>
        ))}</tbody>
      </table>
    </div>

    {card(<>Booked utilization{fDept ? ` · ${fDept}` : ""}</>, <span className="bk-tag">red line = full</span>,
      chart.length === 0 ? <div className="bk-empty">No one with capacity in this view.</div> :
      <ResponsiveContainer width="100%" height={Math.max(200, chart.length * 26)}>
        <BarChart data={chart} layout="vertical" margin={{ top: 4, right: 30, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e6ddd0" horizontal={false} />
          <XAxis type="number" tickFormatter={(v) => v + "%"} tick={{ fontSize: 11, fill: "#8a7a6a" }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#6b5d4f" }} width={70} />
          <Tooltip {...TIP} formatter={(v) => v + "%"} />
          <ReferenceLine x={100} stroke="#b03a21" strokeDasharray="4 4" />
          <RBar dataKey="util" radius={[0, 4, 4, 0]}>
            {chart.map((e, i) => <Cell key={i} fill={uColor(e.util / 100)} />)}
          </RBar>
        </BarChart>
      </ResponsiveContainer>
    )}

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>By employee</h3>
        <Filters><select value={fDept} onChange={(e) => setFDept(e.target.value)}><option value="">All departments</option>{depts.map((d) => <option key={d}>{d}</option>)}</select>{fDept && <button className="bk-clearbtn" onClick={() => setFDept("")}><X size={13} /> Clear</button>}</Filters>
      </div>
      <table className="bk-table bk-read">
        <thead><tr>
          <SortTh label="Employee" k="name" sort={sort} setSort={setSort} />
          <SortTh label="Department" k="dept" sort={sort} setSort={setSort} />
          <SortTh label="Capacity" k="capacity" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Booked" k="booked" sort={sort} setSort={setSort} />
          <SortTh label="Utilized (today)" k="utilizedActual" sort={sort} setSort={setSort} />
          <SortTh label="Projected" k="utilizedProjected" sort={sort} setSort={setSort} align="r" />
          <th>Status</th>
        </tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td><b>{r.name}</b> <MissFlag n={missBy[r.name]} /></td>
              <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</span></td>
              <td className="r mono">{fmtNum(r.capacity)}</td>
              <td><div className="bk-util" title={`${fmtNum(r.assigned)} assigned of ${fmtNum(r.capacity)}`}><Bar value={r.booked} max={1.2} color={uColor(r.booked)} /><span className="mono">{fmtPct(r.booked)}</span></div></td>
              <td><div className="bk-util" title={`${fmtNum(r.done)} done of ${fmtNum(r.capacity)}`}><Bar value={r.utilizedActual} max={1.2} color="#1f6feb" /><span className="mono">{fmtPct(r.utilizedActual)}</span></div></td>
              <td className="r"><span className={"bk-projchip" + (early ? " muted" : "")} title={early ? "Early in the month — projection is low-confidence" : "Estimated month-end utilization"}>{fmtPct(r.utilizedProjected)}</span></td>
              <td><StatusPill s={r.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <div className="bk-empty">No employees in this department.</div>}
    </div>
  </>;
}

/* ------------------------------------------------------------------ */
/*  APPROVALS QUEUE                                                   */
/* ------------------------------------------------------------------ */
function ActivityLog({ data, user }) {
  const [who, setWho] = useState("");
  const [act, setAct] = useState("");
  const [q, setQ] = useState("");
  if (!user.isOwner) return <div className="bk-empty">This log is visible to the owner only.</div>;
  const allLog = data.activity || [];
  const initials = (n) => (n || "?").split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const dayOf = (s) => String(s || "").slice(0, 10);
  const actors = Array.from(new Set(allLog.map((e) => e.actor))).filter(Boolean).sort();
  const list = [...allLog].reverse().filter((e) => (!who || e.actor === who) && (!act || e.action === act) && (!q.trim() || [e.target, e.detail, e.actor].some((x) => String(x || "").toLowerCase().includes(q.toLowerCase()))));
  const groups = [];
  list.forEach((e) => { const dk = dayOf(e.at); let g = groups.find((x) => x.day === dk); if (!g) { g = { day: dk, items: [] }; groups.push(g); } g.items.push(e); });
  return <>
    <p className="bk-note bk-tip">A complete, time-stamped trail of every change across the agency — task edits, approvals, transfers and attendance. <b>Owner-only.</b> Filter by person to see an individual's history.</p>
    <div className="bk-grid-stats bk-stats4">
      <StatCard label="Total events" value={allLog.length} accent="#1f6feb" />
      <StatCard label="People active" value={actors.length} />
      <StatCard label="Showing" value={list.length} accent="#6b3fc4" />
      <StatCard label="Logged today" value={allLog.filter((e) => dayOf(e.at) === todayISO()).length} accent="#2f8f5b" />
    </div>
    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Activity log</h3><span className="bk-tag">{list.length}</span></div>
      <div className="bk-actfilters">
        <label className="bk-field bk-field-inline"><span>Person</span><select value={who} onChange={(e) => setWho(e.target.value)}><option value="">Everyone</option>{actors.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label className="bk-field bk-field-inline"><span>Action</span><select value={act} onChange={(e) => setAct(e.target.value)}><option value="">All actions</option>{Object.entries(ACT_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
        <div className="bk-search"><input value={q} placeholder="Search detail…" onChange={(e) => setQ(e.target.value)} />{q && <button onClick={() => setQ("")}><X size={13} /></button>}</div>
        {(who || act || q) && <button className="bk-minibtn" onClick={() => { setWho(""); setAct(""); setQ(""); }}>Clear</button>}
      </div>
      {list.length === 0 ? <div className="bk-empty">No matching activity yet.</div> : (
        <div className="bk-actwrap">
          {groups.map((g) => (
            <div key={g.day} className="bk-actday">
              <div className="bk-actday-h">{g.day === todayISO() ? "Today" : prettyDate(g.day)}</div>
              <div className="bk-actlist">
                {g.items.map((e) => {
                  const cat = ACT_CAT[e.action] || "edit";
                  const tm = fmt12(String(e.at || "").slice(11)) || fmtStamp(String(e.at || ""));
                  return (
                    <div key={e.id} className="bk-actrow">
                      <div className={"bk-actrow-ic cat-" + cat}>{initials(e.actor)}</div>
                      <div className="bk-actrow-main">
                        <div className="bk-actrow-top"><b>{e.actor}</b><span className={"bk-acttag cat-" + cat}>{ACT_LABEL[e.action] || e.action}</span>{e.target && <span className="bk-actrow-target">{e.target}</span>}</div>
                        {e.detail && <div className="bk-actrow-detail">{e.detail}</div>}
                      </div>
                      <div className="bk-actrow-time">{tm}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </>;
}

function ApprovalsQueue({ data, setTaskApproval, approveTransfer, rejectTransfer, approveRecheckin, rejectRecheckin, approveEdit, rejectEdit, approveReportEdit, rejectReportEdit, approveReportInitial, rejectReportInitial, delTask, user }) {
  const [rejId, setRejId] = useState("");
  const [reason, setReason] = useState("");
  const pendingTasks = data.tasks.filter(taskPending).map((t) => ({ kind: "task", t }));
  const pendingXfer = data.tasks.filter((t) => t.transfer && t.transfer.status === "pending").map((t) => ({ kind: "transfer", t }));
  const pendingRecheck = (data.attendance || []).filter((r) => r.recheckin && r.recheckin.status === "pending").map((r) => ({ kind: "recheckin", r }));
  const pendingEdits = data.tasks.filter((t) => t.editReq && t.editReq.status === "pending").map((t) => ({ kind: "edit", t }));
  const pendingReports = (data.reports || []).filter((r) => r.editReq && r.editReq.status === "pending").map((r) => ({ kind: "report", sub: "edit", r }));
  const pendingReportsInit = (data.reports || []).filter((r) => r.status === "pending" && !(r.editReq && r.editReq.status === "pending")).map((r) => ({ kind: "report", sub: "initial", r }));
  const EDIT_FLD = [["deliverable", "Deliverable"], ["client", "Client"], ["due", "Due"], ["priority", "Priority"]];
  const editChanges = (t) => EDIT_FLD.map(([k, l]) => { const to = (t.editReq.fields || {})[k]; const from = t[k]; if (String(to || "") === String(from || "")) return null; const fmt = (v) => k === "due" ? (v ? prettyDate(v) : "—") : (v || "—"); return { l, from: fmt(from), to: fmt(to) }; }).filter(Boolean);
  const keyAt = (it) => it.kind === "transfer" ? it.t.transfer.at : it.kind === "recheckin" ? it.r.recheckin.at : it.kind === "report" ? (it.sub === "initial" ? it.r.submittedAt : it.r.editReq.at) : it.kind === "edit" ? it.t.editReq.at : (it.t.assignedAt || it.t.createdAt);
  const pending = [...pendingTasks, ...pendingXfer, ...pendingEdits, ...pendingReportsInit, ...pendingReports, ...pendingRecheck].sort((a, b) => (String(keyAt(a)) < String(keyAt(b)) ? 1 : -1));
  const recent = data.tasks.filter((t) => (t.approval === "approved" || t.approval === "rejected") && t.approvedAt).sort((a, b) => (String(a.approvedAt) < String(b.approvedAt) ? 1 : -1)).slice(0, 12);
  const deptOf = Object.fromEntries(data.employees.map((e) => [e.name, e.dept]));
  const doReject = (item) => { if (item.kind === "transfer") rejectTransfer(item.t.id, reason); else if (item.kind === "recheckin") rejectRecheckin(item.r.employee, item.r.date, reason); else if (item.kind === "edit") rejectEdit(item.t.id, reason); else if (item.kind === "report") (item.sub === "initial" ? rejectReportInitial : rejectReportEdit)(item.r.id, reason); else setTaskApproval(item.t.id, "rejected", reason); setRejId(""); setReason(""); };
  const doApprove = (item) => { if (item.kind === "transfer") approveTransfer(item.t.id); else if (item.kind === "recheckin") approveRecheckin(item.r.employee, item.r.date); else if (item.kind === "edit") approveEdit(item.t.id); else if (item.kind === "report") (item.sub === "initial" ? approveReportInitial : approveReportEdit)(item.r.id); else setTaskApproval(item.t.id, "approved"); };
  const idOf = (item) => (item.kind === "recheckin" ? item.r.id + ":recheckin" : item.kind === "report" ? item.r.id + ":report:" + (item.sub || "edit") : item.t.id + ":" + item.kind);
  return <>
    <p className="bk-note bk-tip">Work waiting for sign-off. <b>Approve</b> to let it count in reports and analytics, or <b>reject</b> with an optional reason. Who needs approval is set in <b>Settings → Approvals</b>. Tasks, transfers, overtime work and re-check-ins all surface here.</p>
    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Pending approval</h3><span className="bk-tag">{pending.length}</span></div>
      {pending.length === 0 ? <div className="bk-empty">Nothing waiting — you're all caught up.</div> : (
        <div className="bk-apprlist">
          {pending.map((item) => { const t = item.t; const id = idOf(item); return (
            <div key={id} className="bk-apprcard">
              <div className="bk-apprmain">
                {item.kind === "transfer" ? (
                  <>
                    <div className="bk-apprtitle"><span className="bk-apprtag xfer">Transfer</span><b>{taskLabel(t)}</b>{t.extra && <span className="bk-metatag extra">Extra</span>}</div>
                    <div className="bk-apprmeta"><span><b>{t.transfer.from || t.assignee}</b> → <b>{t.transfer.to}</b></span>{t.client && <span>· {t.client}</span>}{t.due && <span>· due {prettyDate(t.due)}</span>}<span>· status {t.status}</span></div>
                    <div className="bk-apprmeta sub"><span>requested by {t.transfer.by}</span>{t.transfer.at && <span>· {fmtStamp(t.transfer.at)}</span>}</div>
                  </>
                ) : item.kind === "recheckin" ? (
                  <>
                    <div className="bk-apprtitle"><span className="bk-apprtag recheck">Re-check-in</span><b>{item.r.employee}</b>{deptOf[item.r.employee] ? <span className="bk-apprmeta">· {deptOf[item.r.employee]}</span> : null}</div>
                    <div className="bk-apprmeta"><span>{prettyDate(item.r.date)}</span>{item.r.recheckin.from && <span>· left early at {fmt12(item.r.recheckin.from)}</span>}<span>· wants to return during office hours</span></div>
                    <div className="bk-apprmeta sub"><span>requested {fmtStamp(item.r.recheckin.at)}</span></div>
                  </>
                ) : item.kind === "report" ? (
                  item.sub === "initial" ? (
                    <>
                      <div className="bk-apprtitle"><span className="bk-apprtag report">New report</span><b>{item.r.employee}</b>{deptOf[item.r.employee] ? <span className="bk-apprmeta">· {deptOf[item.r.employee]}</span> : null}</div>
                      <div className="bk-apprmeta"><span>{prettyDate(item.r.date)}</span><span>· {item.r.done}/{item.r.target} done · submitted a fresh daily report for sign-off</span></div>
                      <div className="bk-apprdiff">{(() => {
                        const lbl = (id) => { const tt = data.tasks.find((x) => x.id === id); return tt ? taskLabel(tt) : "a task"; };
                        const ids = item.r.taskIds || [];
                        return ids.length ? ids.map((id) => <span key={id} className="bk-apprdiffchip"><em>Task</em> <b>{lbl(id)}</b></span>) : <span className="bk-apprdiff-none">No tasks listed</span>;
                      })()}</div>
                      <div className="bk-apprmeta sub"><span>submitted {fmtStamp(item.r.submittedAt)}</span>{item.r.note && <span>· note: {item.r.note}</span>}</div>
                    </>
                  ) : (
                  <>
                    <div className="bk-apprtitle"><span className="bk-apprtag report">Report change</span><b>{item.r.employee}</b>{deptOf[item.r.employee] ? <span className="bk-apprmeta">· {deptOf[item.r.employee]}</span> : null}</div>
                    <div className="bk-apprmeta"><span>{prettyDate(item.r.date)}</span><span>· proposes edits to a submitted daily report</span></div>
                    <div className="bk-apprdiff">{(() => {
                      const cur = item.r.taskIds || []; const prop = item.r.editReq.taskIds || [];
                      const removed = cur.filter((id) => !prop.includes(id)); const added = prop.filter((id) => !cur.includes(id));
                      const lbl = (id) => { const tt = data.tasks.find((x) => x.id === id); return tt ? taskLabel(tt) : "a task"; };
                      const chips = [];
                      removed.forEach((id) => chips.push(<span key={"r" + id} className="bk-apprdiffchip"><em>Remove</em> <b>{lbl(id)}</b></span>));
                      added.forEach((id) => chips.push(<span key={"a" + id} className="bk-apprdiffchip"><em>Add</em> <b>{lbl(id)}</b></span>));
                      if ((item.r.editReq.note || "") !== (item.r.note || "")) chips.push(<span key="note" className="bk-apprdiffchip"><em>Note</em> <b>updated</b></span>);
                      return chips.length ? chips : <span className="bk-apprdiff-none">No effective change</span>;
                    })()}</div>
                    <div className="bk-apprmeta sub"><span>requested by {item.r.editReq.by}</span>{item.r.editReq.at && <span>· {fmtStamp(item.r.editReq.at)}</span>}</div>
                  </>
                  )
                ) : item.kind === "edit" ? (
                  <>
                    <div className="bk-apprtitle"><span className="bk-apprtag edit">Edit request</span><b>{taskLabel(t)}</b></div>
                    <div className="bk-apprmeta"><span><b>{t.assignee}</b>{deptOf[t.assignee] ? ` · ${deptOf[t.assignee]}` : ""}</span><span>· proposes changes to this task</span></div>
                    <div className="bk-apprdiff">{editChanges(t).length === 0 ? <span className="bk-apprdiff-none">No effective change</span> : editChanges(t).map((c, i) => <span key={i} className="bk-apprdiffchip"><em>{c.l}</em>{c.from} → <b>{c.to}</b></span>)}</div>
                    <div className="bk-apprmeta sub"><span>requested by {t.editReq.by}</span>{t.editReq.at && <span>· {fmtStamp(t.editReq.at)}</span>}</div>
                  </>
                ) : (
                  <>
                    <div className="bk-apprtitle"><span className={"bk-apprtag " + (t.overtime ? "ot" : "task")}>{t.overtime ? "Overtime" : "Task"}</span><b>{taskLabel(t)}</b>{t.extra && <span className="bk-metatag extra">Extra</span>}{isMulti(t) && <span className="bk-typetag">Multi-day</span>}{t.status === "Done" && <span className="bk-metatag" style={{ color: "#1f6f43", background: "#e7f3ec" }}>Done — awaiting sign-off</span>}</div>
                    <div className="bk-apprmeta"><span><b>{t.assignee}</b>{deptOf[t.assignee] ? ` · ${deptOf[t.assignee]}` : ""}</span>{t.client && <span>· {t.client}</span>}{t.due && <span>· due {prettyDate(t.due)}</span>}<span>· {t.priority}</span>{t.quantity > 1 && <span>· qty {t.quantity}</span>}</div>
                    {(t.assignedAt || t.overtimeAt || t.ref || t.notes) && <div className="bk-apprmeta sub">{t.overtime && t.overtimeAt ? <span>done in overtime {fmtStamp(t.overtimeAt)}</span> : t.assignedAt ? <span>assigned {fmtStamp(t.assignedAt)}</span> : null}{t.ref && <span>· ref: {t.ref}</span>}{t.notes && <span>· note: {t.notes}</span>}</div>}
                  </>
                )}
              </div>
              {rejId === id ? (
                <div className="bk-apprrej">
                  <input autoFocus value={reason} placeholder="Reason (optional)" onChange={(e) => setReason(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doReject(item)} />
                  <button className="bk-apprbtn no" onClick={() => doReject(item)}>Confirm reject</button>
                  <button className="bk-minibtn" onClick={() => { setRejId(""); setReason(""); }}>Cancel</button>
                </div>
              ) : (
                <div className="bk-apprbtns">
                  <button className="bk-apprbtn ok" onClick={() => doApprove(item)}><Check size={15} /> Approve</button>
                  <button className="bk-apprbtn no" onClick={() => { setRejId(id); setReason(""); }}><X size={15} /> Reject</button>
                </div>
              )}
            </div>
          ); })}
        </div>
      )}
    </div>
    {recent.length > 0 && (
      <div className="bk-card bk-tablewrap">
        <div className="bk-panel-head"><h3>Recently decided</h3><span className="bk-tag">{recent.length}</span></div>
        <table className="bk-table bk-read">
          <thead><tr><th>Task</th><th>Employee</th><th>Decision</th><th>By</th><th>When</th></tr></thead>
          <tbody>{recent.map((t) => (
            <tr key={t.id}><td><b>{taskLabel(t)}</b></td><td>{t.assignee}</td>
              <td>{t.approval === "approved" ? <span className="bk-metatag" style={{ color: "#1f6f43", background: "#e7f3ec" }}>Approved</span> : <span className="bk-metatag rej">Rejected</span>}{t.approval === "rejected" && t.rejectReason ? <div className="bk-rownote">{t.rejectReason}</div> : null}</td>
              <td className="bk-notes">{t.approvedBy || "—"}</td><td className="mono">{t.approvedAt || "—"}</td></tr>
          ))}</tbody>
        </table>
      </div>
    )}
  </>;
}

/* ------------------------------------------------------------------ */
/*  SHARED CLIENT-ORIENTED ASSIGNMENT FORM                            */
/* ------------------------------------------------------------------ */
function AssignForm({ data, clientNames, delNames, empNames, fixedAssignee, defaultDue, user, onAdd, notify, onClose, modal }) {
  const S = data.settings;
  const today = todayISO();
  const allDel = delNames && delNames.length ? delNames : (data.deliverables || []).map((x) => x.name);
  const [f, setF] = useState({
    client: clientNames[0] || "", deliverable: "",
    assignee: fixedAssignee || (empNames && empNames[0]) || "",
    priority: "Normal", type: "normal", due: defaultDue || today, deadline: "",
    extra: false, extraName: "", ref: "", note: "", effort: "",
  });
  const commits = data.commitments.filter((c) => c.client === f.client && c.deliverable);
  const byDel = {}; commits.forEach((c) => { byDel[c.deliverable] = (byDel[c.deliverable] || 0) + (+c.qty || 0); });
  const delListMonth = Object.keys(byDel);
  const ymKey = ymOf(f.type === "multi" ? (f.deadline || today) : (f.due || today));
  const assignedOf = (del) => data.tasks.filter((t) => t.client === f.client && t.deliverable === del && !taskRejected(t) && ymOf(t.due || t.createdAt || today) === ymKey).reduce((s, t) => s + (+t.quantity || 0), 0);
  const remainOf = (del) => Math.max(0, (byDel[del] || 0) - assignedOf(del));
  useEffect(() => { if (!f.extra) { const first = delListMonth.find((d) => remainOf(d) > 0) || delListMonth[0] || ""; if (!delListMonth.includes(f.deliverable)) setF((x) => ({ ...x, deliverable: first })); } }, [f.client]); // eslint-disable-line
  useEffect(() => { if (f.extra && !f.extraName && allDel.length) setF((x) => ({ ...x, extraName: allDel[0] })); }, [f.extra]); // eslint-disable-line
  const noPlan = delListMonth.length === 0;
  const isExtra = f.extra || noPlan;
  const curRemain = isExtra ? Infinity : remainOf(f.deliverable);
  const deliverable = isExtra ? (f.extraName || "").trim() : f.deliverable;
  const assignee = fixedAssignee || f.assignee;
  const blocked = !f.client || !deliverable || !assignee || !f.priority || (f.type !== "multi" && !f.due) || (!isExtra && curRemain <= 0);

  const add = () => {
    if (blocked) return;
    const approvalNeeded = needsApproval(S, user, "task") && assignee === user.name;
    onAdd({
      deliverable, quantity: 1, assignee, client: f.client,
      due: f.type === "multi" ? (f.deadline || "") : (f.due || today),
      priority: f.priority, status: "Open", type: f.type, workedDates: [],
      extra: isExtra || undefined, ref: f.ref.trim() || undefined, notes: f.note.trim() || undefined,
      effort: f.effort || undefined,
      assignedAt: nowStamp(), approval: approvalNeeded ? "pending" : undefined,
    });
    if (notify) notify(approvalNeeded ? "Task added — sent for approval" : "Task assigned");
    setF((x) => ({ ...x, ref: "", note: "", extraName: "", extra: false }));
    if (onClose) onClose();
  };

  return (
    <div className={"bk-assignform" + (modal ? " bk-assignform-modal" : "")}>
      <div className="bk-form-grid2">
        {!fixedAssignee && <label className="bk-field bk-field-full"><span>Employee</span><select value={f.assignee} onChange={(e) => setF({ ...f, assignee: e.target.value })}>{empNames.map((n) => <option key={n}>{n}</option>)}</select></label>}
        <label className="bk-field"><span>Type</span><select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}><option value="normal">Normal (one-off)</option><option value="multi">Multi-day (ongoing)</option></select></label>
        <label className="bk-field"><span>Client</span><select value={f.client} onChange={(e) => setF({ ...f, client: e.target.value, extra: false })}>{clientNames.length === 0 && <option value="">—</option>}{clientNames.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="bk-field"><span>Priority</span><select value={f.priority} onChange={(e) => setF({ ...f, priority: e.target.value })}>{TASK_PRIORITY.map((p) => <option key={p}>{p}</option>)}</select></label>
        <label className="bk-field"><span>Effort <em className="bk-hint">time band</em></span><select value={f.effort} onChange={(e) => setF({ ...f, effort: e.target.value })}><option value="">Auto · {bandLabel(taskEffortBand({ deliverable }, data.deliverables))}</option>{EFFORT_BANDS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}</select></label>
        {f.type === "multi"
          ? <label className="bk-field"><span>Deadline <em className="bk-optional">(optional)</em></span><input type="date" value={f.deadline} onChange={(e) => setF({ ...f, deadline: e.target.value })} /></label>
          : <label className="bk-field"><span>Due</span><input type="date" value={f.due} onChange={(e) => setF({ ...f, due: e.target.value })} onKeyDown={(e) => e.key === "Enter" && add()} /></label>}
        <label className="bk-field"><span>Deliverable <em className="bk-hint">{isExtra ? "any deliverable" : "remaining this month"}</em></span>
          {isExtra
            ? <select value={f.extraName} onChange={(e) => setF({ ...f, extraName: e.target.value })}>{allDel.length === 0 && <option value="">—</option>}{allDel.map((d) => <option key={d}>{d}</option>)}</select>
            : <select value={f.deliverable} onChange={(e) => setF({ ...f, deliverable: e.target.value })}>{delListMonth.map((d) => <option key={d} value={d} disabled={remainOf(d) <= 0}>{d} — {remainOf(d)} of {byDel[d]} left</option>)}</select>}
        </label>
        <label className="bk-field"><span>Reference <em className="bk-optional">(optional)</em></span><input value={f.ref} placeholder="Brief, link, doc…" onChange={(e) => setF({ ...f, ref: e.target.value })} /></label>
        <label className="bk-field"><span>Note <em className="bk-optional">(optional)</em></span><input value={f.note} placeholder="Anything the assignee should know" onChange={(e) => setF({ ...f, note: e.target.value })} /></label>
      </div>

      {!noPlan && (
        <label className="bk-extratoggle">
          <input type="checkbox" checked={f.extra} onChange={(e) => setF({ ...f, extra: e.target.checked })} />
          <span className="bk-extratoggle-txt"><b>Additional deliverable</b><em>beyond {f.client || "this client"}'s monthly plan</em></span>
        </label>
      )}

      {noPlan && <p className="bk-note bk-note-warn" style={{ margin: "4px 0 10px" }}>{f.client ? <><b>{f.client}</b> has no committed deliverables — pick any deliverable above; it's logged as extra. Set a client's monthly plan under <b>Clients</b>.</> : "Pick a client to see their committed deliverables, or add an additional one."}</p>}
      {!isExtra && curRemain <= 0 && f.deliverable && <p className="bk-note bk-note-warn" style={{ margin: "4px 0 10px" }}>No <b>{f.deliverable}</b> left in {f.client}'s plan for this month. Tick <b>Additional deliverable</b> to assign extra.</p>}
      {needsApproval(S, user, "task") && assignee === user.name && <p className="bk-note" style={{ margin: "4px 0 10px" }}>This task will need approval before it counts in reports — you can still work on it meanwhile.</p>}
      <button className="bk-login-btn bk-submit" disabled={blocked} onClick={add}><Plus size={15} /> Assign task</button>
    </div>
  );
}

function TaskMeta({ t }) {
  if (!t) return null;
  const xfer = t.transfer && t.transfer.status === "pending";
  if (!(t.extra || t.overtime || taskPending(t) || taskRejected(t) || xfer || t.assignedAt || t.ref || t.notes)) return null;
  return (
    <div className="bk-taskmeta">
      {t.extra && <span className="bk-metatag extra">Extra</span>}
      {t.overtime && <span className="bk-metatag ot">Overtime</span>}
      {taskPending(t) && <span className="bk-metatag pend">Pending approval</span>}
      {taskRejected(t) && <span className="bk-metatag rej">Rejected</span>}
      {xfer && <span className="bk-metatag pend">Transfer pending → {t.transfer.to}</span>}
      {t.assignedAt && <span className="bk-metatime" title="Assigned at">{fmtStamp(t.assignedAt)}</span>}
      {t.ref && <span className="bk-metatime" title={"Reference: " + t.ref}>ref</span>}
      {t.notes && <span className="bk-metatime" title={"Note: " + t.notes}>note</span>}
    </div>
  );
}

function EffortChip({ t, deliverables, onSet }) {
  const eff = taskEffortBand(t, deliverables);
  const b = bandOf(eff);
  return (
    <span className={"bk-effchip" + (t.effort ? " set" : "")} title={t.effort ? "Effort set on this task" : "Effort inherited from the deliverable — change it if this task ran longer (e.g. client revisions)"}>
      <Clock size={11} />
      <select value={t.effort || ""} onChange={(e) => onSet(e.target.value)}>
        <option value="">Auto · {b ? b.short : ""}</option>
        {EFFORT_BANDS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
      </select>
    </span>
  );
}

function TaskRow({ t, dept, onCell, onDelete, onClone, empNames, clientNames, delNames, canAssign, toggleWorkday, date, completeTask, onTransfer, deliverables }) {
  const multi = isMulti(t);
  const worked = multi && Array.isArray(t.workedDates) && t.workedDates.includes(date);
  const done = t.status === "Done" || worked;
  const onStatus = (v) => (v === "Done" ? completeTask(t) : onCell(t.id, { status: v }));
  const onAssignee = (v) => (onTransfer ? onTransfer(t.id, v) : onCell(t.id, { assignee: v }));
  return (
    <div className={"bk-tcard editable" + (done ? " done" : "")}>
      <span className="bk-tcard-stripe" style={{ background: multi ? "#6b3fc4" : (TASK_STATUS_COLOR[t.status] || "#7d93ad") }} />
      <div className="bk-tcard-body">
        <div className="bk-tcard-head">
          <div className="bk-tcard-title">
            <div className="bk-tcard-named">
              <span className="bk-tcard-flabel">Deliverable</span>
              <select className="bk-cardtitlesel" value={t.deliverable || ""} onChange={(e) => onCell(t.id, { deliverable: e.target.value })}><option value="">—</option>{delNames.map((d) => <option key={d}>{d}</option>)}</select>
            </div>
            <div className="bk-tcard-named">
              <span className="bk-tcard-flabel">Client</span>
              <select className="bk-cardtitlesel" value={t.client || ""} onChange={(e) => onCell(t.id, { client: e.target.value })}><option value="">—</option>{clientNames.map((c) => <option key={c}>{c}</option>)}</select>
            </div>
            {multi && <span className="bk-typetag" title="Recurs every day until marked Complete; each worked day counts as one task">Multi-day</span>}
          </div>
          <div className="bk-tcard-head-r">
            <div className="bk-tcard-statuswrap">
              <span className="bk-tcard-flabel">Status</span>
              <div className="bk-tcard-status">
                {multi
                  ? <><button className={"bk-todaytog" + (worked ? " on" : "")} onClick={() => toggleWorkday(t.id, date)} title={"Counts one completed task for " + prettyDate(date)}>{worked ? <Check size={13} /> : <CircleDot size={13} />} {worked ? "Worked" : "Mark worked"}</button><select className="bk-statussel-card" style={{ color: TASK_STATUS_COLOR[t.status] || "#7d93ad" }} value={t.status} onChange={(e) => onStatus(e.target.value)}>{TASK_STATUS.map((s) => <option key={s}>{s === "Done" ? "Complete" : s}</option>)}</select></>
                  : <select className="bk-statussel-card" style={{ color: TASK_STATUS_COLOR[t.status] || "#7d93ad" }} value={t.status} onChange={(e) => onStatus(e.target.value)}>{TASK_STATUS.map((s) => <option key={s}>{s}</option>)}</select>}
              </div>
            </div>
            <div className="bk-tcard-acts">
              {onClone && <button className="bk-tact" title="Clone this task" onClick={() => onClone(t)}><Copy size={14} /> Clone</button>}
              <button className="bk-tact del" title="Delete" onClick={() => onDelete(t.id)}><Trash2 size={14} /> Delete</button>
            </div>
          </div>
        </div>
        <div className="bk-tcard-byline">Assigned to <b>{t.assignee}</b>{t.createdBy ? <> · by <b>{t.createdBy}</b></> : null}</div>
        <TaskMeta t={t} />
        <div className="bk-tcard-fields">
          <label className="bk-tcard-f"><span>{multi ? "Deadline" : "Due"}</span><input className="bk-dateinput" type="date" value={t.due || ""} onChange={(e) => onCell(t.id, { due: e.target.value })} /></label>
          <label className="bk-tcard-f"><span>Priority</span><select className="bk-cellsel bk-prio" style={{ color: TASK_PRIORITY_COLOR[t.priority] || "#1f6feb", fontWeight: 600 }} value={t.priority || "Normal"} onChange={(e) => onCell(t.id, { priority: e.target.value })}>{TASK_PRIORITY.map((p) => <option key={p}>{p}</option>)}</select></label>
          <label className="bk-tcard-f"><span>Effort</span><EffortChip t={t} deliverables={deliverables} onSet={(v) => onCell(t.id, { effort: v })} /></label>
        </div>
      </div>
    </div>
  );
}

function Tasks({ data, M, addTask, updateTask, completeTask, onTransfer, cloneTask, notify, delTask, setTarget, toggleWorkday, clientNames, empNames, delNames, canSetTarget, user, generateMonthly }) {
  const S = data.settings;
  const [tab, setTab] = useState("tasks");
  const [date, setDate] = useState(todayISO());
  const [fEmp, setFEmp] = useState("");
  const [fDept, setFDept] = useState("");
  const [fStatus, setFStatus] = useState("");
  const [fClient, setFClient] = useState("");
  const [fDel, setFDel] = useState("");
  const [fPriority, setFPriority] = useState("");
  const [fType, setFType] = useState("");
  const [fBy, setFBy] = useState("");
  const [bucket, setBucket] = useState("open");
  const [q, setQ] = useState("");
  const [fOpen, setFOpen] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [openEmp, setOpenEmp] = useState("");
  const [addEmp, setAddEmp] = useState("");
  const [sort, setSort] = useState({ key: "achievement", dir: -1 });
  const [viewMode, setViewMode] = useState("list"); // list | calendar
  const [calMonth, setCalMonth] = useState(ymOf(todayISO())); // YYYY-MM
  const [calScope, setCalScope] = useState("team"); // team | emp
  const [calEmp, setCalEmp] = useState("");
  const [scrollEmp, setScrollEmp] = useState(""); // employee to scroll to after a calendar→list jump
  const deptOf = Object.fromEntries(data.employees.map((e) => [e.name, e.dept]));

  const active = data.employees.filter((e) => isEmpActive(e));
  const _today = todayISO();
  const achTint = (ach) => (ach == null ? "" : ach >= (S.greenT || 0.8) ? "good" : ach >= 0.5 ? "mid" : "warn");
  // per-day rollup used by both the week strip and the month calendar
  const dayMetrics = (day, mode, empName) => {
    const arr = (mode === "emp" && empName) ? data.tasks.filter((t) => t.assignee === empName) : data.tasks;
    let due = 0, done = 0; const items = [];
    arr.forEach((t) => {
      if (taskRejected(t)) return;
      if (isMulti(t)) { if ((t.workedDates || []).includes(day)) { done++; items.push({ t, done: true, multi: true }); } }
      else if (t.due === day) { const dn = t.status === "Done" && t.doneAt === day; due++; if (dn) done++; items.push({ t, done: dn, multi: false }); }
      else if (t.status === "Done" && t.doneAt === day) { done++; }
    });
    let target = 0;
    if (isWorkingDay(day, S)) {
      if (mode === "emp" && empName) { const e = active.find((x) => x.name === empName); target = e ? targetOfEmp(e, S) : 0; }
      else target = active.reduce((s, e) => s + targetOfEmp(e, S), 0);
    }
    const ach = target > 0 ? Math.min(done / target, 1) : (done > 0 ? 1 : null);
    return { due, done, target, ach, items };
  };
  // week strip (Mon-start) around the selected date
  const _wd = dowOf(date);
  const weekStart = addDays(date, _wd === 0 ? -6 : 1 - _wd);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  // month grid for the calendar
  const [calY, calM] = calMonth.split("-").map(Number);
  const daysInCal = new Date(calY, calM, 0).getDate();
  const firstDow = dowOf(calMonth + "-01");
  const lead = firstDow === 0 ? 6 : firstDow - 1;
  const calCells = [...Array(lead).fill(null), ...Array.from({ length: daysInCal }, (_, i) => `${calMonth}-${pad2(i + 1)}`)];
  const MON_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const shiftYm = (ym, delta) => { let [y, m] = ym.split("-").map(Number); m += delta; while (m < 1) { m += 12; y--; } while (m > 12) { m -= 12; y++; } return `${y}-${pad2(m)}`; };
  const calEmpName = calScope === "emp" ? (calEmp || (active[0] && active[0].name) || "") : "";
  useEffect(() => {
    if (viewMode !== "list" || !scrollEmp) return;
    const id = "bk-emp-" + slug(scrollEmp);
    const t = setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); setScrollEmp(""); }, 90);
    return () => clearTimeout(t);
  }, [viewMode, scrollEmp]); // eslint-disable-line

  const rows = applySort(evalTasks(data, date, S).filter((r) => (!fDept || r.dept === fDept) && (!fEmp || r.name === fEmp)), sort);
  const team = {
    target: rows.reduce((s, r) => s + r.target, 0), done: rows.reduce((s, r) => s + r.done, 0),
    carry: rows.reduce((s, r) => s + r.carry, 0), blocked: rows.reduce((s, r) => s + r.blocked, 0),
    extra: rows.reduce((s, r) => s + r.extra, 0), met: rows.filter((r) => r.met).length, people: rows.length,
  };
  team.ach = team.target > 0 ? Math.min(team.done / team.target, 1) : 0;
  const teamWorked = rows.filter((r) => !r.noWork);
  team.workTarget = teamWorked.reduce((s, r) => s + r.target, 0);
  team.ach = team.workTarget > 0 ? Math.min(team.done / team.workTarget, 1) : 0;
  team.workPeople = teamWorked.length;
  team.noTask = rows.length - teamWorked.length;
  const isToday = date === todayISO();

  const activeMultiOn = (t, dd) => isMulti(t) && t.status !== "Done" && t.status !== "Blocked" && (!t.createdAt || t.createdAt <= dd) && (!t.due || dd <= t.due);
  const list = data.tasks.filter((t) => {
    if (bucket === "due" && !(isMulti(t) ? activeMultiOn(t, date) : t.due === date)) return false;
    if (bucket === "carry" && !(isMulti(t) ? (t.due && date > t.due && t.status !== "Done" && t.status !== "Blocked") : (t.due && t.due < date && t.status !== "Done" && t.status !== "Blocked"))) return false;
    if (bucket === "open" && !(t.status === "Open" || t.status === "In Progress")) return false;
    if (bucket === "done" && !(isMulti(t) ? (t.workedDates || []).includes(date) : (t.status === "Done" && t.doneAt === date))) return false;
    if (fEmp && t.assignee !== fEmp) return false;
    if (fDept && deptOf[t.assignee] !== fDept) return false;
    if (fStatus && t.status !== fStatus) return false;
    if (fClient && (t.client || "") !== fClient) return false;
    if (fDel && t.deliverable !== fDel) return false;
    if (fPriority && (t.priority || "Normal") !== fPriority) return false;
    if (fType && (isMulti(t) ? "multi" : "normal") !== fType) return false;
    if (fBy && t.createdBy !== fBy) return false;
    if (q.trim() && ![t.deliverable, t.assignee, t.client].some((x) => String(x || "").toLowerCase().includes(q.toLowerCase()))) return false;
    return true;
  }).sort((a, b) => (String(a.due) < String(b.due) ? -1 : String(a.due) > String(b.due) ? 1 : 0));

  return <>
    <div className="bk-metricrow">
      <div className="bk-metric"><span className="bk-metric-v" style={{ color: "#1f6feb" }}>{team.target}</span><span className="bk-metric-l">{isToday ? "Today's target" : "Day target"}</span></div>
      <div className="bk-metric"><span className="bk-metric-v" style={{ color: "#2f8f5b" }}>{team.done}</span><span className="bk-metric-l">Completed</span></div>
      <div className="bk-metric"><span className="bk-metric-v" style={{ color: team.ach >= 0.8 ? "#2f8f5b" : "#d98c1f" }}>{fmtPct(team.ach)}</span><span className="bk-metric-l">Achievement</span></div>
      <div className="bk-metric"><span className="bk-metric-v">{team.met}/{team.workPeople}</span><span className="bk-metric-l">Hit target</span></div>
      <div className="bk-metric"><span className="bk-metric-v" style={{ color: team.carry ? "#c0392f" : "#2f8f5b" }}>{team.carry}</span><span className="bk-metric-l">Carry-forward</span></div>
      <div className="bk-metric"><span className="bk-metric-v" style={{ color: "#e8b923" }}>{team.extra}</span><span className="bk-metric-l">Extra done</span></div>
    </div>
    {team.noTask > 0 && <p className="bk-note bk-nowork-note"><Info size={13} /> {team.noTask} {team.noTask === 1 ? "person has" : "people have"} no tasks assigned {isToday ? "today" : "this day"} — they're shown as <b>“No tasks”</b> (a neutral day, not a missed target) and left out of the achievement above. Assign work or leave as-is.</p>}

    <div className="bk-taskbar">
      <div className="bk-segwrap bk-viewtog">
        <button className={"bk-segbtn" + (viewMode === "list" ? " on" : "")} onClick={() => setViewMode("list")}><ListChecks size={15} /> List</button>
        <button className={"bk-segbtn" + (viewMode === "calendar" ? " on" : "")} onClick={() => setViewMode("calendar")}><CalendarDays size={15} /> Calendar</button>
      </div>
      <div className="bk-taskbar-nav">
        {viewMode === "list" ? <>
          <div className="bk-daterange">
            <button onClick={() => setDate((d) => addDays(d, -1))} aria-label="Previous day"><ChevronRight size={16} style={{ transform: "rotate(180deg)" }} /></button>
            <label className="bk-daterange-lab bk-daterange-pick" title="Pick a date"><CalendarDays size={14} />{isToday ? "Today" : dowShort(date)} · {prettyDate(date)}<input type="date" value={date} onChange={(e) => setDate(e.target.value || todayISO())} /></label>
            <button onClick={() => setDate((d) => addDays(d, 1))} aria-label="Next day"><ChevronRight size={16} /></button>
          </div>
          {!isToday && <button className="bk-todaypill" onClick={() => setDate(todayISO())}>Today</button>}
        </> : <>
          <div className="bk-daterange">
            <button onClick={() => setCalMonth((m) => shiftYm(m, -1))} aria-label="Previous month"><ChevronRight size={16} style={{ transform: "rotate(180deg)" }} /></button>
            <span className="bk-daterange-lab">{MON_FULL[calM - 1]} {calY}</span>
            <button onClick={() => setCalMonth((m) => shiftYm(m, 1))} aria-label="Next month"><ChevronRight size={16} /></button>
          </div>
          {calMonth !== ymOf(todayISO()) && <button className="bk-todaypill" onClick={() => setCalMonth(ymOf(todayISO()))}>This month</button>}
          <div className="bk-segwrap bk-scopetog">
            <button className={"bk-segbtn" + (calScope === "team" ? " on" : "")} onClick={() => setCalScope("team")}>Team</button>
            <button className={"bk-segbtn" + (calScope === "emp" ? " on" : "")} onClick={() => setCalScope("emp")}>Per person</button>
          </div>
          {calScope === "emp" && <select className="bk-calempsel" value={calEmpName} onChange={(e) => setCalEmp(e.target.value)}>{active.map((e) => <option key={e.name}>{e.name}</option>)}</select>}
        </>}
      </div>
    </div>

    <p className="bk-note bk-tip">Open any employee to set their <b>daily target</b> and manage their tasks. Each day is scored against the tasks <b>due that day</b> versus that person's daily target. Open the guide below for the details.</p>
    <HelpPanel items={[
      { term: "Daily target", formula: "tasks per day", desc: "How many tasks this person is expected to complete each day. Set it inside each person's row." },
      { term: "Due today", formula: "due = this day", desc: "Tasks planned for the selected day — the day is scored against these." },
      { term: "Carry-forward", formula: "overdue & open", desc: "Tasks past their due date that aren't done yet; they roll forward instead of vanishing." },
      { term: "Done / Extra", formula: "status = Done", desc: "Done counts toward the day's target; anything beyond the target is Extra." },
      { term: "Normal vs Multi-day", formula: "task type", desc: "Normal finishes once. Multi-day reappears every day until marked Complete; each worked day counts as one task." },
      { term: "Monthly capacity", formula: "target × working days", desc: "The month's ceiling for a person — automatically reduced by any days they were absent." },
    ]} />

    {viewMode === "list" && (
      <div className="bk-weekstrip">
        <button className="bk-weeknav" onClick={() => setDate((d) => addDays(d, -7))} title="Previous week">‹</button>
        <div className="bk-weekdays">
          {weekDays.map((d) => {
            const m = dayMetrics(d, fEmp ? "emp" : "team", fEmp);
            const isSel = d === date; const isTod = d === _today; const off = !isWorkingDay(d, S);
            return (
              <button key={d} className={"bk-weekpill" + (isSel ? " sel" : "") + (off ? " off" : "")} onClick={() => setDate(d)}>
                <span className="bk-weekdow">{dowShort(d).slice(0, 1)}</span>
                <span className={"bk-weeknum" + (isTod ? " today" : "")}>{+d.slice(8)}</span>
                <span className="bk-weekhint">
                  {m.due > 0 && <i className={"bk-weekdot " + (achTint(m.ach) || "todo")} />}
                  {m.due > 0 ? <small>{m.done}/{m.due}</small> : <small className="bk-weekempty">·</small>}
                </span>
              </button>
            );
          })}
        </div>
        <button className="bk-weeknav" onClick={() => setDate((d) => addDays(d, 7))} title="Next week">›</button>
      </div>
    )}

    {fEmp && (() => {
      const fe = data.employees.find((e) => e.name === fEmp);
      const ev = evalTaskDay(data, fEmp, date, S, fe);
      const ini = fEmp.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
      return (
        <div className="bk-focusbanner">
          <div className="bk-avatar sm" style={{ background: DEPT_COLORS[fe ? fe.dept : ""] || "#1f6feb" }}>{ini}</div>
          <div className="bk-focus-id"><b>{fEmp}</b><span>{fe ? fe.role + " · " + fe.dept : ""}</span></div>
          <div className="bk-focus-metrics">
            <div><span>Daily target</span><b>{ev.target}</b></div>
            <div><span>Done</span><b>{ev.done}/{ev.target}</b></div>
            <div><span>Achievement</span><b style={{ color: ev.noWork ? "#6b829c" : (ev.achievement >= 0.8 ? "#1f6f43" : "#9a6510") }}>{ev.noWork ? "N/A" : fmtPct(ev.achievement)}</b></div>
            <div><span>Carry-forward</span><b style={{ color: ev.carry ? "#c0392f" : "#1f6f43" }}>{ev.carry}</b></div>
            <div><span>Extra</span><b>{ev.extra}</b></div>
          </div>
          <button className="bk-clearbtn" onClick={() => setFEmp("")}><X size={13} /> Clear focus</button>
        </div>
      );
    })()}

    {viewMode === "list" && <>
    <div className="bk-tasktoolbar bk-toolbar-end">
      <div className="bk-filterdd">
        <button className={"bk-filterbtn" + (fOpen ? " open" : "") + (([fEmp, fDept, fClient, fDel, fPriority, fStatus, fBy].filter(Boolean).length + (q.trim() ? 1 : 0)) ? " active" : "")} onClick={() => setFOpen((v) => !v)}><Filter size={14} /> Filters{([fEmp, fDept, fClient, fDel, fPriority, fStatus, fBy].filter(Boolean).length + (q.trim() ? 1 : 0)) > 0 && <span className="bk-filterbadge">{[fEmp, fDept, fClient, fDel, fPriority, fStatus, fBy].filter(Boolean).length + (q.trim() ? 1 : 0)}</span>}<ChevronDown size={13} className={"bk-filterchev" + (fOpen ? " open" : "")} /></button>
        {fOpen && <>
          <div className="bk-filterscrim" onClick={() => setFOpen(false)} />
          <div className="bk-filterpanel">
            <div className="bk-filterpanel-h"><b>Filter tasks</b>{([fEmp, fDept, fClient, fDel, fPriority, fStatus, fBy].filter(Boolean).length + (q.trim() ? 1 : 0)) > 0 && <button className="bk-filterclear" onClick={() => { setFEmp(""); setFDept(""); setFClient(""); setFDel(""); setFPriority(""); setFStatus(""); setFBy(""); setQ(""); }}>Clear all</button>}</div>
            <div className="bk-filtersearch"><Search size={14} /><input value={q} placeholder="Search deliverable, assignee, client…" onChange={(e) => setQ(e.target.value)} />{q && <button onClick={() => setQ("")}><X size={13} /></button>}</div>
            <FilterGroup label="Employee" value={fEmp} options={empNames} onChange={setFEmp} />
            <FilterGroup label="Department" value={fDept} options={data.departments} onChange={setFDept} />
            <FilterGroup label="Client" value={fClient} options={clientNames} onChange={setFClient} />
            <FilterGroup label="Deliverable" value={fDel} options={delNames} onChange={setFDel} />
            <FilterGroup label="Priority" value={fPriority} options={TASK_PRIORITY} onChange={setFPriority} />
            <FilterGroup label="Status" value={fStatus} options={TASK_STATUS} onChange={setFStatus} />
            <FilterGroup label="Assigned by" value={fBy} options={Array.from(new Set(data.tasks.map((t) => t.createdBy).filter(Boolean))).sort()} onChange={setFBy} />
          </div>
        </>}
      </div>
    </div>

    <p className="bk-note bk-tip">Each person is listed below. Open one to set their <b>daily target</b>, assign client deliverables, and manage their tasks for {isToday ? "today" : prettyDate(date)}.</p>

    {rows.length === 0 ? <div className="bk-empty">No employees match this filter.</div> : (
      <div className="bk-empaccord">
        {rows.map((r) => {
          const open = openEmp === r.name;
          const ts = list.filter((t) => t.assignee === r.name);
          const emp = active.find((e) => e.name === r.name);
          const fn = r.name.split(" ")[0];
          return (
            <div key={r.name} id={"bk-emp-" + slug(r.name)} className={"bk-empcard" + (open ? " open" : "")}>
              <button className="bk-emphead" onClick={() => { setOpenEmp(open ? "" : r.name); setAddEmp(""); }}>
                <ChevronRight size={16} className="bk-empchev" />
                <span className="bk-empname"><b>{r.name}</b><small style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</small></span>
                <span className="bk-empmetric"><b>{r.noWork ? "—" : `${r.done}/${r.target}`}</b><em>done / target</em></span>
                <span className={"bk-empach " + (r.noWork ? "none" : (r.achievement >= (S.greenT || 0.8) ? "good" : r.achievement >= 0.5 ? "mid" : "warn"))} title={r.noWork ? "No tasks assigned for this day" : ""}>{r.noWork ? "No tasks" : fmtPct(r.achievement)}</span>
                {r.carry > 0 && <span className="bk-empcarry" title="Carry-forward">{r.carry} carry</span>}
                <span className="bk-empcount">{ts.length}</span>
              </button>
              {open && (
                <div className="bk-empbody">
                  <div className="bk-emptarget">
                    <div className="bk-emptarget-set">
                      <span>Daily target</span>
                      {canSetTarget
                        ? <input className="bk-qtyinput" type="number" min="0" placeholder={S.defaultDailyTarget} value={emp && emp.dailyTarget != null && emp.dailyTarget !== "" ? emp.dailyTarget : ""} onChange={(ev) => setTarget(r.name, ev.target.value)} />
                        : <b>{r.target}</b>}
                      <em>blank = default {S.defaultDailyTarget} · monthly capacity {r.target * M.wd}</em>
                    </div>
                    <div className="bk-emptarget-stats">
                      <span>Done <b>{r.done}</b></span><span>Open <b>{r.openToday}</b></span><span>Carry <b className={r.carry ? "warn" : ""}>{r.carry}</b></span><span>Extra <b>{r.extra}</b></span>
                    </div>
                    <button className="bk-login-btn bk-addtoggle" onClick={() => setAddEmp(r.name)}><Plus size={14} /> Assign task</button>
                  </div>
                  <div className="bk-segwrap bk-bucket bk-bucket-emp">
                    {[["open", "All open"], ["due", "Due this day"], ["carry", "Carry-forward"], ["done", "Done this day"], ["all", "Everything"]].map(([k, l]) => (
                      <button key={k} className={"bk-segbtn" + (bucket === k ? " on" : "")} onClick={() => setBucket(k)}>{l}</button>
                    ))}
                  </div>
                  {ts.length === 0 ? <div className="bk-empty">No tasks in this view for {fn}.</div> : (
                    <div className="bk-tlist bk-tlist-console">{ts.map((t) => <TaskRow key={t.id} t={t} dept={deptOf[t.assignee]} onCell={updateTask} onDelete={delTask} onClone={cloneTask} empNames={empNames} clientNames={clientNames} delNames={delNames} canAssign toggleWorkday={toggleWorkday} date={date} completeTask={completeTask} onTransfer={onTransfer} deliverables={data.deliverables} />)}</div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    )}
    </>}

    {viewMode === "calendar" && (
      <div className="bk-card bk-calwrap">
        <div className="bk-callegend">
          <span>Each day shows what's <b>due</b> with a tint for <b>target met</b>.</span>
          <span className="bk-callegk"><i className="bk-weekdot good" /> on track</span>
          <span className="bk-callegk"><i className="bk-weekdot mid" /> partial</span>
          <span className="bk-callegk"><i className="bk-weekdot warn" /> behind</span>
          <span className="bk-callegk"><i className="bk-chipdot over" /> overdue</span>
        </div>
        <div className="bk-calgrid bk-calhead">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="bk-caldow">{d}</div>)}</div>
        <div className="bk-calgrid">
          {calCells.map((day, idx) => {
            if (!day) return <div key={"b" + idx} className="bk-calcell empty" />;
            const m = dayMetrics(day, calScope, calEmpName);
            const off = !isWorkingDay(day, S); const hol = isHolidayDay(day, S);
            const isTod = day === _today;
            const shown = m.items.slice(0, 3);
            const more = m.items.length - shown.length;
            return (
              <button key={day} className={"bk-calcell " + (achTint(m.ach) || (off ? "rest" : "none")) + (isTod ? " today" : "")} onClick={() => { setDate(day); if (calScope === "emp" && calEmpName) { setOpenEmp(calEmpName); setBucket("due"); setScrollEmp(calEmpName); } setViewMode("list"); }}>
                <div className="bk-calcell-top">
                  <span className="bk-caldate">{+day.slice(8)}</span>
                  {off ? <span className="bk-calrest">{hol ? "Holiday" : "Off"}</span> : (m.due > 0 || m.done > 0) ? <span className="bk-calcount">{m.done}/{m.due || m.done}</span> : null}
                </div>
                <div className="bk-calchips">
                  {shown.map((it, i) => {
                    const over = !it.multi && !it.done && it.t.due < _today;
                    const cls = it.done ? "done" : over ? "over" : "todo";
                    const label = calScope === "team" ? `${it.t.deliverable} · ${it.t.assignee.split(" ")[0]}` : it.t.deliverable;
                    return <span key={i} className={"bk-calchip " + cls} title={`${it.t.deliverable}${it.t.client ? " · " + it.t.client : ""} · ${it.t.assignee}${it.multi ? " (multi-day)" : ""}`}><i className={"bk-chipdot " + cls} />{label}</span>;
                  })}
                  {more > 0 && <span className="bk-calmore">+{more} more</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    )}
    {addEmp && (
      <div className="bk-modal-scrim" onClick={() => setAddEmp("")}>
        <div className="bk-modal bk-modal-assign" onClick={(e) => e.stopPropagation()}>
          <div className="bk-modal-head"><h3>Assign to {addEmp.split(" ")[0]}</h3><button className="bk-icon-btn" onClick={() => setAddEmp("")}><X size={16} /></button></div>
          <div className="bk-modal-body">
            <div className="bk-modalform">
              <p className="bk-note" style={{ margin: "0 0 14px" }}>Pick a client deliverable, or tick <b>Additional</b> for anything else. It's assigned to <b>{addEmp}</b> for the date you choose.</p>
              <AssignForm data={data} clientNames={clientNames} delNames={delNames} fixedAssignee={addEmp} defaultDue={date} user={user} onAdd={addTask} notify={notify} onClose={() => setAddEmp("")} modal />
            </div>
          </div>
        </div>
      </div>
    )}
  </>;
}

function Performance({ M, data }) {
  const [sort, setSort] = useState({ key: "achievement", dir: -1 });
  const [fDept, setFDept] = useState("");
  const missBy = Object.fromEntries(M.attRows.map((r) => [r.name, r.missOut]));
  const P = M.perfRows;
  const rows = applySort(P.filter((r) => !fDept || r.dept === fDept), sort);
  const sum = (f) => P.reduce((s, r) => s + f(r), 0);
  const avg = (f) => (P.length ? sum(f) / P.length : 0);
  const team = { done: sum((r) => r.done), assigned: sum((r) => r.assigned), carry: sum((r) => r.carry), extra: sum((r) => r.extra), onTime: avg((r) => r.onTime), ach: avg((r) => r.achievement) };
  const chart = [...P].sort((a, b) => b.achievement - a.achievement).map((r) => ({ name: r.name.split(" ")[0], ach: Math.round(r.achievement * 100) }));
  const aColor = (p) => (p >= 100 ? "#2f8f5b" : p >= 70 ? "#d98c1f" : "#c0392f");
  const deptAgg = data.departments.map((d) => {
    const rs = P.filter((r) => r.dept === d);
    if (!rs.length) return null;
    const n = rs.length;
    return { dept: d, head: n, done: rs.reduce((s, r) => s + r.done, 0), assigned: rs.reduce((s, r) => s + r.assigned, 0), carry: rs.reduce((s, r) => s + r.carry, 0), ach: rs.reduce((s, r) => s + r.achievement, 0) / n, onTime: rs.reduce((s, r) => s + r.onTime, 0) / n };
  }).filter(Boolean);
  const ranked = [...P].filter((r) => r.assigned > 0).sort((a, b) => b.achievement - a.achievement);
  const leader = ranked[0];
  const laggard = ranked.length > 1 ? ranked[ranked.length - 1] : null;
  return <>
    <p className="bk-note bk-tip">Performance is measured purely on tasks — no manual scoring or weights. <b>Achievement</b> = tasks done ÷ monthly capacity (daily target × {M.wd} working days, minus any absent days). <b>On-time</b> = completed on or before the due date. <b>Completion</b> = done ÷ assigned.</p>
    <HelpPanel items={[
      { term: "Achievement", formula: "done ÷ capacity", desc: "Did they do a full month's worth of work? Measured against their whole capacity — the headline performance number." },
      { term: "Completion", formula: "done ÷ assigned", desc: "Of the work actually handed to them, how much got finished. Someone given little work can still score high here." },
      { term: "On-time", formula: "met the due date", desc: "Share of completed tasks finished on or before their due date." },
      { term: "Carry", formula: "overdue & open", desc: "Their unfinished, overdue tasks rolling forward into later days." },
      { term: "Extra", formula: "beyond capacity", desc: "Tasks completed above their monthly capacity — over-delivery." },
    ]} />
    <div className="bk-grid-stats">
      <StatCard label="Tasks Done" value={team.done} sub={`of ${team.assigned} assigned · ${M.ym}`} accent="#2f8f5b" />
      <StatCard label="Avg Achievement" value={fmtPct(team.ach)} sub="vs capacity" accent={team.ach >= 0.8 ? "#2f8f5b" : "#d98c1f"} />
      <StatCard label="Avg On-Time" value={fmtPct(team.onTime)} accent="#1f6feb" />
      <StatCard label="Carry-Forward" value={team.carry} sub="open & overdue" accent={team.carry ? "#c0392f" : "#2f8f5b"} />
      <StatCard label="Extra Done" value={team.extra} sub="beyond capacity" accent="#e8b923" />
    </div>
    {card("Achievement by employee", <span className="bk-tag">{M.ym}</span>,
      <ResponsiveContainer width="100%" height={Math.max(220, chart.length * 26)}>
        <BarChart data={chart} layout="vertical" margin={{ top: 4, right: 42, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" horizontal={false} />
          <XAxis type="number" tickFormatter={(v) => v + "%"} tick={{ fontSize: 11, fill: "#6b829c" }} />
          <YAxis type="category" dataKey="name" width={74} tick={{ fontSize: 11, fill: "#33506f" }} />
          <Tooltip {...TIP} formatter={(v) => v + "%"} />
          <ReferenceLine x={100} stroke="#2f8f5b" strokeDasharray="4 4" />
          <RBar dataKey="ach" radius={[0, 4, 4, 0]} barSize={13}>{chart.map((e, i) => <Cell key={i} fill={aColor(e.ach)} />)}</RBar>
        </BarChart>
      </ResponsiveContainer>
    )}
    {leader && (
      <div className="bk-grid-2">
        <div className="bk-card bk-perfcall lead">
          <div className="bk-perfcall-ic"><Trophy size={22} /></div>
          <div><div className="bk-perfcall-lbl">Top performer · {M.ym}</div><div className="bk-perfcall-name">{leader.name}</div>
            <div className="bk-perfcall-sub">{fmtPct(leader.achievement)} achievement · {leader.done} done · {fmtPct(leader.onTime)} on-time</div></div>
        </div>
        {laggard && <div className="bk-card bk-perfcall lag">
          <div className="bk-perfcall-ic"><Activity size={22} /></div>
          <div><div className="bk-perfcall-lbl">Needs attention</div><div className="bk-perfcall-name">{laggard.name}</div>
            <div className="bk-perfcall-sub">{fmtPct(laggard.achievement)} achievement · {laggard.carry} carry-forward · {fmtPct(laggard.onTime)} on-time</div></div>
        </div>}
      </div>
    )}

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Department performance</h3><span className="bk-tag">{M.ym}</span></div>
      <table className="bk-table bk-read">
        <thead><tr><th>Department</th><th className="r">People</th><th className="r">Done</th><th className="r">Assigned</th><th>Avg Achievement</th><th className="r">Avg On-time</th><th className="r">Carry</th></tr></thead>
        <tbody>{deptAgg.map((r) => (
          <tr key={r.dept}>
            <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</span></td>
            <td className="r mono">{r.head}</td>
            <td className="r mono"><b>{r.done}</b></td>
            <td className="r mono">{r.assigned}</td>
            <td><div className="bk-util"><Bar value={r.ach} max={1.2} color={aColor(r.ach * 100)} /><span className="mono">{fmtPct(r.ach)}</span></div></td>
            <td className="r mono">{fmtPct(r.onTime)}</td>
            <td className="r mono" style={{ color: r.carry ? "#c0392f" : "#6b829c" }}>{r.carry || 0}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Employee performance</h3>
        <Filters><select value={fDept} onChange={(e) => setFDept(e.target.value)}><option value="">All departments</option>{data.departments.map((d) => <option key={d}>{d}</option>)}</select>{fDept && <button className="bk-clearbtn" onClick={() => setFDept("")}><X size={13} /> Clear</button>}</Filters>
      </div>
      <table className="bk-table bk-read">
        <thead><tr>
          <SortTh label="Employee" k="name" sort={sort} setSort={setSort} />
          <SortTh label="Dept" k="dept" sort={sort} setSort={setSort} />
          <SortTh label="Target/day" k="target" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Capacity" k="capacity" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Assigned" k="assigned" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Done" k="done" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Completion" k="completion" sort={sort} setSort={setSort} />
          <SortTh label="On-time" k="onTime" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Achievement" k="achievement" sort={sort} setSort={setSort} />
          <SortTh label="Carry" k="carry" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Extra" k="extra" sort={sort} setSort={setSort} align="r" />
        </tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.name}>
            <td><b>{r.name}</b> <MissFlag n={missBy[r.name]} /></td>
            <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</span></td>
            <td className="r mono">{r.target}</td>
            <td className="r mono">{r.capacity}</td>
            <td className="r mono">{r.assigned}</td>
            <td className="r mono"><b>{r.done}</b></td>
            <td className="r mono">{fmtPct(r.completion)}</td>
            <td className="r mono">{fmtPct(r.onTime)}</td>
            <td><div className="bk-util"><Bar value={r.achievement} max={1.2} color={aColor(r.achievement * 100)} /><span className="mono">{fmtPct(r.achievement)}</span></div></td>
            <td className="r mono" style={{ color: r.carry ? "#c0392f" : "#6b829c" }}>{r.carry || 0}</td>
            <td className="r mono" style={{ color: r.extra ? "#1f6f43" : "#6b829c" }}>{r.extra ? "+" + r.extra : 0}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  </>;
}

function ReportEditCard({ r, allTasks, activity, editGate, onResubmit, onDismiss }) {
  const tasks = (r.taskIds || []).map((id) => allTasks.find((t) => t.id === id)).filter(Boolean);
  const status = r.status || "submitted";
  const editP = r.editReq && r.editReq.status === "pending";
  const editR = r.editReq && r.editReq.status === "rejected";
  const pend = editP || status === "pending";
  const rej = editR || status === "rejected";
  const [open, setOpen] = useState(false);
  const [ids, setIds] = useState(r.taskIds || []);
  const [note, setNote] = useState(r.note || "");
  useEffect(() => { setIds(r.taskIds || []); setNote(r.note || ""); }, [r.taskIds, r.note, r.submittedAt, editP, editR]); // eslint-disable-line
  const norm = (a) => JSON.stringify([...(a || [])].sort());
  const excluded = (r.taskIds || []).filter((id) => !ids.includes(id));
  const changed = norm(ids) !== norm(r.taskIds) || note !== (r.note || "");
  const canResub = changed && !pend && ids.length > 0;
  const toggle = (id) => setIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const lblOf = (id) => { const tt = allTasks.find((x) => x.id === id); return tt ? taskLabel(tt) : "a task"; };
  const submit = () => { if (!canResub) return; onResubmit(r.id, { taskIds: ids, note }); };
  const log = (activity || []).filter((e) => e.entity && e.entity.type === "report" && e.entity.id === r.id).slice().sort((a, b) => (String(a.at) < String(b.at) ? 1 : -1));
  const badge = pend ? { cls: "pend", text: status === "pending" ? "Awaiting approval" : "Change awaiting approval" } : rej ? { cls: "rej", text: status === "rejected" ? "Report declined" : "Change declined" } : { cls: "ok", text: "Submitted" };
  return (
    <div className={"bk-repedit" + (open ? " open" : "")}>
      <div className="bk-repedit-head" onClick={() => setOpen((v) => !v)}>
        <span className="bk-repedit-d">{prettyDate(r.date)}</span>
        <div className="bk-repedit-m"><span>Done <b>{r.done}/{r.target}</b></span><span><b>{(r.taskIds || []).length}</b> {(r.taskIds || []).length === 1 ? "task" : "tasks"}</span></div>
        <div className="bk-repedit-r"><span className={"bk-repstate " + badge.cls + " sm"}>{badge.text}</span><ChevronDown size={15} className={"bk-filterchev" + (open ? " open" : "")} /></div>
      </div>
      {open && (
        <div className="bk-repedit-body">
          {editP && <div className="bk-repedit-banner pend"><Clock size={13} /> This change is awaiting a senior's approval — the report stays as it was until then.</div>}
          {status === "pending" && <div className="bk-repedit-banner pend"><Clock size={13} /> This fresh report is awaiting a senior's approval.</div>}
          {rej && <div className="bk-repedit-banner rej"><span><X size={13} /> {status === "rejected" ? "This report was declined" : "Your last change was declined"}{((r.editReq && r.editReq.reason) || r.statusReason) ? ` — ${(r.editReq && r.editReq.reason) || r.statusReason}` : ""}. Adjust and submit again, or dismiss to drop it.</span>{onDismiss && <button className="bk-repedit-dismiss" onClick={() => onDismiss(r.id)}>Dismiss</button>}</div>}
          <div className="bk-repsection-h">Tasks in this report <span>{ids.length} of {tasks.length} kept</span></div>
          {tasks.length === 0 ? <div className="bk-empty">No tasks attached.</div> : tasks.map((t) => { const on = ids.includes(t.id); return (
            <label key={t.id} className={"bk-repedit-task" + (on ? "" : " off")}>
              <input type="checkbox" checked={on} disabled={pend} onChange={() => toggle(t.id)} />
              <div className="bk-repedit-tl"><b>{taskLabel(t)}</b><div className="bk-repedit-tmeta"><span style={{ color: TASK_PRIORITY_COLOR[t.priority], fontWeight: 600 }}>{t.priority}</span>{t.client && <span>· {t.client}</span>}{t.due && <span>· due {prettyDate(t.due)}</span>}{isMulti(t) && <span className="bk-typetag">Multi-day</span>}{!on && <span className="bk-repcard-x">will be excluded</span>}</div></div>
            </label>
          ); })}
          <label className="bk-field bk-field-wide" style={{ marginTop: 12 }}><span>Note</span><textarea rows={2} value={note} disabled={pend} placeholder="Anything to add…" onChange={(e) => setNote(e.target.value)} /></label>
          {excluded.length > 0 && !pend && <p className="bk-note bk-note-warn" style={{ margin: "8px 0" }}>This will send {excluded.length} {excluded.length === 1 ? "exclusion" : "exclusions"} for approval — <b>{excluded.map(lblOf).join(", ")}</b>{editGate ? "" : " (applies immediately)"}.</p>}
          <div className="bk-repedit-foot">
            <button className="bk-login-btn bk-submit" disabled={!canResub} onClick={submit}><ClipboardCheck size={14} /> {editGate ? "Submit change for approval" : "Save change"}</button>
            {ids.length === 0 && <span className="bk-note" style={{ margin: 0, fontSize: 12, color: "#c0392f" }}>Keep at least one task in the report.</span>}
          </div>
          {log.length > 0 && (
            <div className="bk-replog">
              <div className="bk-replog-h">Report log</div>
              {log.map((e) => (
                <div key={e.id} className="bk-replog-row"><span className={"bk-replog-dot cat-" + (ACT_CAT[e.action] || "edit")} /><div className="bk-replog-main"><b>{ACT_LABEL[e.action] || e.action}</b>{e.detail ? <span> · {e.detail}</span> : null}<span className="bk-replog-by"> — {e.actor}</span></div><span className="bk-replog-time">{fmtStamp(e.at)}</span></div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MyReport({ data, M, user, submitReport, requestReportEdit, dismissReportEdit, resendReport, updateTask }) {
  const S = data.settings;
  const me = data.employees.find((e) => e.name === user.name);
  const [date, setDate] = useState(todayISO());
  const ev = evalTaskDay(data, user.name, date, S, me);
  const initialGate = needRepInitial(S, user);
  const editGate = needRepEdit(S, user);
  const lblOf = (id) => { const tt = data.tasks.find((x) => x.id === id); return tt ? taskLabel(tt) : "a task"; };

  const doneAll = data.tasks.filter((t) => t.assignee === user.name && (isMulti(t) ? (t.workedDates || []).includes(date) : (t.status === "Done" && (t.doneAt || t.due) === date)));
  const donePending = doneAll.filter((t) => taskPending(t));
  const doneTasks = doneAll.filter((t) => taskCounts(t));
  const existing = (data.reports || []).find((r) => r.employee === user.name && r.date === date);
  const repStatus = existing ? (existing.status || "submitted") : null;
  const editPend = !!(existing && existing.editReq && existing.editReq.status === "pending");
  const initialPend = repStatus === "pending";
  const initialRej = repStatus === "rejected";
  const locked = editPend || initialPend;

  const reportedIds = new Set((data.reports || []).filter((r) => r.employee === user.name).flatMap((r) => {
    const out = [];
    if ((r.status || "submitted") !== "rejected") out.push(...(r.taskIds || []));
    if (r.editReq && r.editReq.status === "pending") out.push(...(r.editReq.taskIds || []));
    return out;
  }));
  const candidates = doneTasks.filter((t) => !reportedIds.has(t.id));

  const [picked, setPicked] = useState([]);
  const [note, setNote] = useState("");
  const sig = existing ? `${existing.id}:${existing.submittedAt || ""}:${repStatus}:${existing.editReq ? existing.editReq.status : ""}` : "none";
  useEffect(() => { setPicked(candidates.map((t) => t.id)); setNote(existing && !existing.editReq ? (existing.note || "") : ""); }, [date, sig]); // eslint-disable-line
  const togglePick = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const hasLink = (t) => !!(t.link && String(t.link).trim());
  const missingLinks = candidates.filter((t) => picked.includes(t.id) && !hasLink(t));
  const canSubmit = !locked && missingLinks.length === 0 && picked.length > 0;
  const submit = () => {
    if (!canSubmit) return;
    if (!existing) submitReport({ id: uid(), employee: user.name, date, target: ev.target, done: ev.done, extra: ev.extra, carry: ev.carry, taskIds: picked, note, status: initialGate ? "pending" : "submitted", submittedAt: nowStamp() });
    else if (initialRej) submitReport({ id: existing.id, employee: user.name, date, target: ev.target, done: ev.done, extra: ev.extra, carry: ev.carry, taskIds: Array.from(new Set([...(existing.taskIds || []), ...picked])), note: note || existing.note || "", status: initialGate ? "pending" : "submitted", submittedAt: nowStamp() });
    else requestReportEdit(existing.id, { taskIds: Array.from(new Set([...(existing.taskIds || []), ...picked])), note: note || existing.note || "" });
  };

  const mine = (data.reports || []).filter((r) => r.employee === user.name).sort((a, b) => (a.date < b.date ? 1 : -1));
  const rejected = [];
  mine.forEach((r) => {
    if (r.editReq && r.editReq.status === "rejected") rejected.push({ r, kind: "edit", reason: r.editReq.reason || "" });
    else if ((r.status || "submitted") === "rejected") rejected.push({ r, kind: "initial", reason: r.statusReason || "" });
  });

  const badge = !existing ? { cls: "none", text: "Not submitted" }
    : initialPend ? { cls: "pend", text: "Awaiting approval" }
    : initialRej ? { cls: "rej", text: "Report declined" }
    : editPend ? { cls: "pend", text: "Change awaiting approval" }
    : (existing.editReq && existing.editReq.status === "rejected") ? { cls: "rej", text: "Change declined" }
    : { cls: "ok", text: "Submitted" };
  const submitLabel = !existing ? (initialGate ? "Submit for approval" : "Submit report") : initialRej ? (initialGate ? "Send for approval again" : "Re-submit report") : (editGate ? "Submit added tasks for approval" : "Add to report");

  return <>
    <div className={"bk-card bk-rephead st-" + badge.cls}>
      <div className="bk-rephead-top">
        <div className="bk-rephead-nav">
          <button onClick={() => setDate((d) => addDays(d, -1))} title="Previous day">‹</button>
          <div className="bk-rephead-date"><b>{dowShort(date)}, {prettyDate(date)}</b>{date === todayISO() && <span className="bk-rephead-today">Today</span>}</div>
          <button onClick={() => setDate((d) => addDays(d, 1))} title="Next day" disabled={date >= todayISO()}>›</button>
          {date !== todayISO() && <button className="bk-rephead-jump" onClick={() => setDate(todayISO())}>Jump to today</button>}
        </div>
        <div className="bk-rephead-right">
          <input className="bk-rephead-pick" type="date" max={todayISO()} value={date} onChange={(e) => setDate(e.target.value || todayISO())} />
          <span className={"bk-repstate " + badge.cls}>{badge.cls === "ok" ? <Check size={13} /> : badge.cls === "pend" ? <Clock size={13} /> : badge.cls === "rej" ? <X size={13} /> : <CircleDot size={13} />}{badge.text}{badge.cls === "ok" && existing.submittedAt ? ` · ${fmtStamp(existing.submittedAt)}` : ""}</span>
        </div>
      </div>
      <div className="bk-rephead-metrics">
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: "#1f6feb" }}>{ev.target}</div><div className="bk-metric-l">Target</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: ev.noWork ? "#6b829c" : (ev.met ? "#2f8f5b" : "#d98c1f") }}>{ev.noWork ? "—" : `${ev.done}/${ev.target}`}</div><div className="bk-metric-l">Done vs Target</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: ev.noWork ? "#6b829c" : (ev.achievement >= 0.8 ? "#2f8f5b" : "#d98c1f") }}>{ev.noWork ? "N/A" : fmtPct(ev.achievement)}</div><div className="bk-metric-l">Achievement</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: "#e8b923" }}>{ev.extra}</div><div className="bk-metric-l">Extra</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: ev.carry ? "#c0392f" : "#2f8f5b" }}>{ev.carry}</div><div className="bk-metric-l">Carry-Forward</div></div>
      </div>
    </div>

    {rejected.length > 0 && (
      <div className="bk-card bk-panel bk-rejpanel">
        <div className="bk-panel-head"><h3>Rejected report tasks from earlier</h3><span className="bk-tag warn">{rejected.length}</span></div>
        <p className="bk-note" style={{ margin: "0 0 12px", fontSize: 12.5 }}>A senior declined these, so nothing changed in the report. Talk it through with them, then <b>send it for approval again</b> — or <b>dismiss</b> to drop it. A declined task you wanted to add is also back in your completed-tasks list for its day, so you can include it in a later report instead.</p>
        {rejected.map(({ r, kind, reason }) => {
          let chips = [];
          if (kind === "initial") chips = (r.taskIds || []).map((id) => <span key={id} className="bk-apprdiffchip"><em>Task</em> <b>{lblOf(id)}</b></span>);
          else {
            const cur = r.taskIds || [], prop = r.editReq.taskIds || [];
            (prop.filter((id) => !cur.includes(id))).forEach((id) => chips.push(<span key={"a" + id} className="bk-apprdiffchip"><em>Add</em> <b>{lblOf(id)}</b></span>));
            (cur.filter((id) => !prop.includes(id))).forEach((id) => chips.push(<span key={"x" + id} className="bk-apprdiffchip"><em>Exclude</em> <b>{lblOf(id)}</b></span>));
            if ((r.editReq.note || "") !== (r.note || "")) chips.push(<span key="n" className="bk-apprdiffchip"><em>Note</em> <b>edit</b></span>);
          }
          return (
            <div key={r.id} className="bk-rejrow">
              <div className="bk-rejrow-main">
                <div className="bk-rejrow-d"><button className="bk-rejrow-date" onClick={() => setDate(r.date)} title="Open this date">{prettyDate(r.date)}</button><span className="bk-repstate rej sm">{kind === "initial" ? "Report declined" : "Change declined"}</span>{reason && <span className="bk-rejrow-reason">“{reason}”</span>}</div>
                <div className="bk-apprdiff">{chips.length ? chips : <span className="bk-apprdiff-none">No effective change</span>}</div>
              </div>
              <div className="bk-rejrow-actions">
                <button className="bk-rejrow-resend" onClick={() => resendReport(r.id)}><Clock size={13} /> Send for approval again</button>
                <button className="bk-rejrow-dismiss" onClick={() => dismissReportEdit(r.id)}><X size={13} /> Dismiss</button>
              </div>
            </div>
          );
        })}
      </div>
    )}

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>{!existing ? "Today's report" : initialRej ? "Re-submit report" : "Add newly-completed tasks"}</h3>{!locked && candidates.length > 0 && <span className="bk-tag">{picked.length} of {candidates.length} selected</span>}</div>

      {locked ? (
        <div className="bk-repedit-banner pend"><Clock size={13} /> {initialPend ? "Your report is with a senior for approval — you can check out once it's approved." : "Your change is awaiting approval. The report stays as it was until then. You can track it in Report history below."}</div>
      ) : (
        <>
          <p className="bk-note bk-tip" style={{ marginTop: 0 }}>{!existing ? <>Pick the tasks you completed today — each needs an <b>output link</b> (file, post, page or proof). {initialGate ? "Your report goes to a senior for approval, and you can check out once it's approved." : ""}</> : initialRej ? "This fresh report was declined. Adjust the tasks and send it for approval again." : <>These are tasks you completed <b>after</b> submitting today's report. Adding them {editGate ? "goes to a senior for approval" : "updates the report straight away"}. To <b>exclude</b> a task already in this report, open it in <b>Report history</b> below.</>}</p>
          {candidates.length === 0 ? <div className="bk-empty">{doneTasks.length === 0 ? `No tasks marked Done for ${prettyDate(date)}. Mark some Done in Today's Tasks or Planner first.` : existing ? "No new completed tasks to add. To change this report, open it in Report history below." : "Every completed task for this day is already accounted for."}</div> : (
            <div className="bk-rep-list">
              {candidates.map((t) => { const inc = picked.includes(t.id); const need = inc && !hasLink(t); return (
                <div key={t.id} className={"bk-repcard" + (inc ? " on" : "") + (need ? " need" : "")}>
                  <input type="checkbox" className="bk-repcard-chk" checked={inc} onChange={() => togglePick(t.id)} />
                  <div className="bk-repcard-body">
                    <div className="bk-repcard-id" onClick={() => togglePick(t.id)}><b>{taskLabel(t)}</b>
                      <div className="bk-repcard-meta"><span className="bk-repcard-del">{t.deliverable || "—"}</span>{t.client && <span>· {t.client}</span>}<span>· <em style={{ color: TASK_PRIORITY_COLOR[t.priority], fontWeight: 600, fontStyle: "normal" }}>{t.priority}</em></span>{t.due && <span>· due {prettyDate(t.due)}</span>}<span>· {bandOf(taskEffortBand(t, data.deliverables)).short} effort</span>{t.quantity > 1 && <span>· qty {t.quantity}</span>}{isMulti(t) && <span className="bk-typetag">Multi-day</span>}{t.createdBy && t.createdBy !== user.name && <span>· by {t.createdBy}</span>}</div>
                    </div>
                    <div className="bk-repcard-link">
                      <div className={"bk-cm-input" + (hasLink(t) ? " filled" : need ? " err" : "")}><Link2 size={14} /><input value={t.link || ""} placeholder="Output link — file, post, page or proof" onChange={(e) => updateTask(t.id, { link: e.target.value })} /></div>
                      {hasLink(t) && <a className="bk-linkopen" href={t.link} target="_blank" rel="noreferrer" title="Open link"><Eye size={14} /></a>}
                    </div>
                    {need && <div className="bk-repcard-flag"><AlertTriangle size={12} /> Add an output link to include this task</div>}
                  </div>
                </div>
              ); })}
            </div>
          )}
          {ev.carryTasks.length > 0 && <div className="bk-carrybox"><b>Carry-forward ({ev.carryTasks.length}):</b> {ev.carryTasks.map((t) => taskLabel(t)).join(", ")}</div>}
          {donePending.length > 0 && <div className="bk-pendbox"><b>Waiting for task approval ({donePending.length}):</b> {donePending.map((t) => taskLabel(t)).join(", ")} — these won't count or appear here until a senior approves them.</div>}
          {candidates.length > 0 && <>
            <label className="bk-field bk-field-wide" style={{ marginTop: 14 }}><span>Note (optional)</span><textarea rows={3} value={note} placeholder="Anything to add about today…" onChange={(e) => setNote(e.target.value)} /></label>
            {missingLinks.length > 0 && <p className="bk-note bk-note-warn" style={{ margin: "10px 0" }}>Add an output link for every selected task before submitting — <b>{missingLinks.length}</b> still {missingLinks.length === 1 ? "needs a link" : "need links"}.</p>}
            <button className="bk-login-btn bk-submit" disabled={!canSubmit} onClick={submit}><ClipboardCheck size={15} /> {submitLabel}</button>
          </>}
        </>
      )}
    </div>

    {mine.length > 0 && (
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Report history</h3><span className="bk-tag">{mine.length}</span></div>
        <p className="bk-note" style={{ margin: "0 0 12px", fontSize: 12.5 }}>Open any day's report to change it — uncheck a task to exclude it, then submit. {editGate ? "Each change goes to a senior for approval" : "Changes apply straight away"}, and the full trail shows in that report's log.</p>
        {mine.slice(0, 30).map((r) => <ReportEditCard key={r.id} r={r} allTasks={data.tasks} activity={data.activity} editGate={editGate} onResubmit={requestReportEdit} onDismiss={dismissReportEdit} />)}
      </div>
    )}
  </>;
}

function Profit({ M, data }) {
  const [sort, setSort] = useState({ key: "profit", dir: -1 });
  const rows = applySort(M.profRows, sort);
  const totalRes = M.profRows.reduce((s, r) => s + r.resCost, 0);
  const totalCost = M.profRows.reduce((s, r) => s + r.resCost + r.overhead, 0);
  const chart = [...M.profRows].sort((a, b) => b.revenue - a.revenue).slice(0, 10).map((r) => ({ name: r.name.length > 12 ? r.name.slice(0, 11) + "…" : r.name, Revenue: Math.round(r.revenue), Cost: Math.round(r.resCost + r.overhead), Profit: Math.round(r.profit) }));
  const cpt = data.employees.filter((e) => isEmpActive(e)).map((e) => ({ name: e.name, dept: e.dept, salary: e.salary || 0, target: targetOfEmp(e, data.settings), cost: M.costPerTask[e.name] || 0 })).sort((a, b) => b.cost - a.cost);

  return <>
    <div className="bk-grid-stats bk-stats3">
      <StatCard label="Total Revenue" value={fmtINR(M.totalRevenue)} accent="#1f6f43" grad />
      <StatCard label="Total Cost" value={fmtINR(totalCost)} sub="resource + overhead" accent="#b03a21" />
      <StatCard label="Net Profit" value={fmtINR(M.netProfit)} accent={M.netProfit >= 0 ? "#1f6f43" : "#b03a21"} grad />
      <StatCard label="Blended Margin" value={fmtPct(M.margin)} />
      <StatCard label="Most Profitable" value={M.mostProfit} accent="#1f6f43" />
      <StatCard label="Least Profitable" value={M.leastProfit} accent="#b03a21" />
    </div>
    <p className="bk-note bk-tip">Each client is charged the <b>salary cost of the work done for them</b>, weighted by <b>effort</b>. Every task carries a time-band (a default per deliverable, adjustable on the task when revisions make it longer); a person's salary is spread across their working hours (≈{(+data.settings.workingHoursPerDay) || 8}h × {M.wd} days) and allocated to each client by the <b>effort-hours</b> spent on their tasks. Idle capacity stays in overhead; no one is charged more than their salary. Overhead — every cost not tied to a client — is then spread across <b>total company revenue</b>, so project &amp; website income carries its share.</p>
    <HelpPanel items={[
      { term: "Effort band", formula: "time bucket", desc: "Each task's size (< 1 hr … 8+ hrs), defaulted per deliverable and adjustable per task. This is the weight used to share out cost." },
      { term: "Resource cost", formula: "salary × effort share", desc: "A person's salary split across clients by the effort-hours spent on each — so a few big tasks can cost more than many tiny ones." },
      { term: "Overhead", formula: "split evenly", desc: "All costs not tied to a client (rent, tools, management salaries), shared equally across active clients." },
      { term: "Profit", formula: "revenue − cost − overhead", desc: "What's left from a client's retainer after their resource cost and overhead share." },
      { term: "Margin", formula: "profit ÷ revenue", desc: "Profit as a percentage of what the client pays you." },
    ]} />

    {card("Revenue · cost · profit by client", <span className="bk-tag">top 10 · {M.ym}</span>,
      <ResponsiveContainer width="100%" height={Math.max(240, chart.length * 34)}>
        <BarChart data={chart} layout="vertical" margin={{ top: 4, right: 20, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" horizontal={false} />
          <XAxis type="number" tickFormatter={(v) => "₹" + (Math.abs(v) >= 1000 ? (v / 1000).toFixed(0) + "k" : v)} tick={{ fontSize: 11, fill: "#6b829c" }} />
          <YAxis type="category" dataKey="name" width={92} tick={{ fontSize: 11, fill: "#33506f" }} />
          <Tooltip {...TIP} formatter={(v) => fmtINR(v)} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <RBar dataKey="Revenue" fill="#1f6feb" radius={[0, 3, 3, 0]} barSize={9} />
          <RBar dataKey="Cost" fill="#d98c1f" radius={[0, 3, 3, 0]} barSize={9} />
          <RBar dataKey="Profit" fill="#2f8f5b" radius={[0, 3, 3, 0]} barSize={9} />
        </BarChart>
      </ResponsiveContainer>
    )}

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Client profitability</h3><span className="bk-tag">resource cost {fmtINR(totalRes)}</span></div>
      <table className="bk-table bk-read">
        <thead><tr>
          <SortTh label="Client" k="name" sort={sort} setSort={setSort} />
          <SortTh label="Effort" k="hours" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Revenue" k="revenue" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Resource Cost" k="resCost" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Overhead" k="overhead" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Profit" k="profit" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Margin" k="margin" sort={sort} setSort={setSort} />
        </tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td><b>{r.name}</b></td>
              <td className="r mono">{r.hours ? (Math.round(r.hours * 10) / 10) + " h" : "—"}</td>
              <td className="r mono">{fmtINR(r.revenue)}</td>
              <td className="r mono">{fmtINR(r.resCost)}</td>
              <td className="r mono">{fmtINR(r.overhead)}</td>
              <td className="r mono" style={{ color: r.profit >= 0 ? "#1f6f43" : "#b03a21", fontWeight: 600 }}>{fmtINR(r.profit)}</td>
              <td><div className="bk-util"><Bar value={Math.max(r.margin, 0)} max={0.4} color={r.margin >= 0.15 ? "#2f8f5b" : r.margin >= 0 ? "#d98c1f" : "#c0492f"} /><span className="mono">{fmtPct(r.margin)}</span></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Cost per task by employee</h3><span className="bk-tag">salary ÷ (target × {M.wd})</span></div>
      <table className="bk-table bk-read">
        <thead><tr><th>Employee</th><th>Department</th><th className="r">Monthly Salary</th><th className="r">Target/day</th><th className="r">Tasks/mo</th><th className="r">Cost / Task</th></tr></thead>
        <tbody>{cpt.map((r) => (
          <tr key={r.name}>
            <td><b>{r.name}</b></td>
            <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</span></td>
            <td className="r mono">{fmtINR(r.salary)}</td>
            <td className="r mono">{r.target}</td>
            <td className="r mono">{r.target * M.wd}</td>
            <td className="r mono"><b>{fmtINR(r.cost)}</b></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  </>;
}

function Departments({ M, data }) {
  const [sort, setSort] = useState({ key: "profit", dir: -1 });
  const rows = applySort(M.deptRows, sort);
  const totRev = M.deptRows.reduce((s, r) => s + r.revenue, 0);
  const totSal = M.deptRows.reduce((s, r) => s + r.salary, 0);
  const chart = [...M.deptRows].map((r) => ({ name: r.dept.replace(" Development", " Dev").replace(" Management", " Mgmt"), profit: Math.round(r.profit) }));

  return <>
    <div className="bk-grid-stats">
      <StatCard label="Departments" value={M.deptRows.length} />
      <StatCard label="Revenue Supported" value={fmtINR(totRev)} accent="#1f6f43" />
      <StatCard label="Salary Cost" value={fmtINR(totSal)} accent="#b03a21" />
      <StatCard label="Most Profitable" value={M.loadedDept === "—" ? "—" : ([...M.deptRows].sort((a, b) => b.profit - a.profit)[0] || {}).dept || "—"} accent="#1f6f43" />
    </div>
    <p className="bk-note bk-tip">Revenue is attributed to each department by its share of total committed work. Cost is the department's salaries; <b>profit contribution</b> = attributed revenue − salaries. Utilization is task-based (assigned ÷ capacity). Management has no client deliverables, so it shows no utilization — its salary is pure overhead.</p>

    {card("Profit contribution by department", <span className="bk-tag">{M.ym}</span>,
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={chart} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6b829c" }} />
          <YAxis tickFormatter={(v) => "₹" + (Math.abs(v) >= 1000 ? (v / 1000).toFixed(0) + "k" : v)} tick={{ fontSize: 11, fill: "#6b829c" }} width={48} />
          <Tooltip {...TIP} formatter={(v) => fmtINR(v)} />
          <ReferenceLine y={0} stroke="#9fb0c4" />
          <RBar dataKey="profit" radius={[5, 5, 0, 0]}>{chart.map((e, i) => <Cell key={i} fill={e.profit >= 0 ? "#2f8f5b" : "#c0492f"} />)}</RBar>
        </BarChart>
      </ResponsiveContainer>
    )}

    <div className="bk-card bk-tablewrap">
      <table className="bk-table bk-read">
        <thead><tr>
          <SortTh label="Department" k="dept" sort={sort} setSort={setSort} />
          <SortTh label="Head" k="head" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Capacity" k="cap" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Assigned" k="assigned" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Revenue" k="revenue" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Salary" k="salary" sort={sort} setSort={setSort} align="r" />
          <SortTh label="Utilization" k="util" sort={sort} setSort={setSort} />
          <SortTh label="Profit" k="profit" sort={sort} setSort={setSort} align="r" />
        </tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.dept}>
              <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>●</span> <b>{r.dept}</b></td>
              <td className="r mono">{r.head}</td>
              <td className="r mono">{fmtNum(r.cap)}</td>
              <td className="r mono">{fmtNum(r.assigned)}</td>
              <td className="r mono">{fmtINR(r.revenue)}</td>
              <td className="r mono">{fmtINR(r.salary)}</td>
              <td><div className="bk-util"><Bar value={r.util} max={1.2} color={r.util >= 0.95 ? "#c0492f" : r.util >= 0.8 ? "#d98c1f" : "#2f8f5b"} /><span className="mono">{r.cap > 0 ? fmtPct(r.util) : "—"}</span></div></td>
              <td className="r mono" style={{ color: r.profit >= 0 ? "#1f6f43" : "#b03a21", fontWeight: 600 }}>{fmtINR(r.profit)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>;
}

function Hiring({ data, M }) {
  const S = data.settings;
  const hireCap = (S.defaultDailyTarget || 3) * M.wd;
  const [work, setWork] = useState([{ dept: data.departments[0], tasks: 20 }]);
  const [hires, setHires] = useState([]);

  const active = data.employees.filter((e) => isEmpActive(e));
  const avgSalary = (d) => {
    const rs = active.filter((e) => e.dept === d);
    if (rs.length) return rs.reduce((s, e) => s + (e.salary || 0), 0) / rs.length;
    return active.length ? active.reduce((s, e) => s + (e.salary || 0), 0) / active.length : 20000;
  };

  const deptMap = {};
  M.deptRows.forEach((r) => (deptMap[r.dept] = r));
  const addTasks = {}, addHires = {};
  data.departments.forEach((d) => { addTasks[d] = 0; addHires[d] = 0; });
  work.forEach((w) => { if (w.dept) addTasks[w.dept] += (+w.tasks || 0); });
  hires.forEach((h) => { if (h.dept) addHires[h.dept] += (+h.count || 0); });

  const rows = data.departments.map((d) => {
    const base = deptMap[d] || { cap: 0, assigned: 0 };
    const curUtil = base.cap > 0 ? base.assigned / base.cap : 0;
    const addCap = addHires[d] * hireCap;
    const newCap = (base.cap || 0) + addCap;
    const newAssigned = (base.assigned || 0) + addTasks[d];
    const util = newCap > 0 ? newAssigned / newCap : 0;
    const verdict = newCap <= 0 ? "nodata" : util >= S.redT ? "red" : util >= S.greenT ? "yellow" : "green";
    return { dept: d, curUtil, curCap: base.cap || 0, addedTasks: addTasks[d], hires: addHires[d], newCap, util, verdict, touched: addTasks[d] > 0 || addHires[d] > 0 };
  });

  const touched = rows.filter((r) => r.touched);
  const needHire = touched.some((r) => r.verdict === "red");
  const tight = !needHire && touched.some((r) => r.verdict === "yellow");
  const totalNewTasks = data.departments.reduce((s, d) => s + addTasks[d], 0);
  const totalHires = data.departments.reduce((s, d) => s + addHires[d], 0);
  const addedPayroll = hires.reduce((s, h) => s + (+h.count || 0) * avgSalary(h.dept), 0);
  const sumCap = rows.reduce((s, r) => s + r.newCap, 0);
  const sumAssigned = rows.reduce((s, r) => s + r.curCap * r.curUtil + r.addedTasks, 0);
  const projUtil = sumCap > 0 ? sumAssigned / sumCap : 0;

  const setW = (i, k, v) => setWork((a) => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const setH = (i, k, v) => setHires((a) => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const recoSub = needHire
    ? "Projected demand pushes at least one department past full capacity — even with the hires you've planned. Add more headcount before committing."
    : tight ? "The team can absorb the work, but one or more departments will run hot. Watch utilization closely."
    : touched.length ? "Your plan works — current capacity (plus any planned hires) comfortably covers the new workload."
    : "Add some workload below to model the impact on each department.";

  return <>
    <p className="bk-note bk-tip">Everything is in <b>tasks per month</b>. A department's capacity = its people's daily targets × {M.wd} working days, and one new hire adds about <b>{hireCap} tasks/month</b>. Describe the new work in plain terms, optionally plan some hires, and see whether the team can absorb it.</p>

    <div className={"bk-reco " + (needHire ? "hire" : tight ? "tight" : "safe")}>
      <div className="bk-reco-icon">{needHire ? <AlertTriangle size={26} /> : <Sparkles size={26} />}</div>
      <div>
        <div className="bk-reco-title">{needHire ? "Hire an additional resource" : tight ? "You can take it on — but it will be tight" : touched.length ? "You can take this on safely" : "Model a scenario"}</div>
        <div className="bk-reco-sub">{recoSub}</div>
      </div>
    </div>

    <div className="bk-grid-stats">
      <StatCard label="New Tasks / mo" value={fmtNum(totalNewTasks)} accent="#1f6feb" />
      <StatCard label="Planned Hires" value={totalHires} accent="#7d4ed9" />
      <StatCard label="Added Payroll" value={fmtINR(addedPayroll) + "/mo"} sub="estimated" accent="#b03a21" />
      <StatCard label="Resulting Utilization" value={sumCap > 0 ? fmtPct(projUtil) : "—"} accent={projUtil >= 0.95 ? "#c0492f" : projUtil >= 0.8 ? "#d98c1f" : "#2f8f5b"} />
    </div>

    <div className="bk-grid-2">
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>New workload</h3><span className="bk-tag">tasks / month</span></div>
        <div className="bk-sim-items">
          {work.map((it, i) => (
            <div key={i} className="bk-sim-row">
              <select value={it.dept} onChange={(e) => setW(i, "dept", e.target.value)}>{data.departments.map((d) => <option key={d}>{d}</option>)}</select>
              <input type="number" value={it.tasks} title="extra tasks per month" onChange={(e) => setW(i, "tasks", e.target.value)} />
              <button className="bk-icon-btn" onClick={() => setWork((a) => a.filter((_, j) => j !== i))}><Trash2 size={15} /></button>
            </div>
          ))}
          <button className="bk-add" onClick={() => setWork((a) => [...a, { dept: data.departments[0], tasks: 10 }])}><Plus size={15} /> Add workload</button>
        </div>

        <div className="bk-subhead">Plan hires (optional)</div>
        <div className="bk-sim-items">
          {hires.length === 0 && <p className="bk-note" style={{ margin: "0 0 8px" }}>No hires planned. Add one to see how extra headcount changes the picture.</p>}
          {hires.map((h, i) => (
            <div key={i} className="bk-sim-row">
              <select value={h.dept} onChange={(e) => setH(i, "dept", e.target.value)}>{data.departments.map((d) => <option key={d}>{d}</option>)}</select>
              <input type="number" value={h.count} title="number of new hires" onChange={(e) => setH(i, "count", e.target.value)} />
              <button className="bk-icon-btn" onClick={() => setHires((a) => a.filter((_, j) => j !== i))}><Trash2 size={15} /></button>
            </div>
          ))}
          <button className="bk-add" onClick={() => setHires((a) => [...a, { dept: data.departments[0], count: 1 }])}><UserPlus size={15} /> Add hire</button>
        </div>
        <p className="bk-note" style={{ marginTop: 10 }}>Added payroll uses each department's average salary as the estimate per hire.</p>
      </div>

      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Projected department load</h3></div>
        <table className="bk-table bk-read bk-compact">
          <thead><tr><th>Dept</th><th className="r">+Tasks</th><th className="r">+Hires</th><th className="r">Current</th><th>Projected</th><th>Verdict</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.dept} style={{ opacity: r.touched ? 1 : 0.5 }}>
                <td>{r.dept.replace(" Management", " Mgmt").replace(" Development", " Dev")}{r.hires > 0 && <span className="bk-plus">+{r.hires}</span>}</td>
                <td className="r mono">{r.addedTasks ? "+" + fmtNum(r.addedTasks) : "—"}</td>
                <td className="r mono">{r.hires || "—"}</td>
                <td className="r mono" style={{ color: "#6b829c" }}>{r.curCap > 0 ? fmtPct(r.curUtil) : "—"}</td>
                <td><div className="bk-util"><Bar value={r.util} max={1.2} color={r.verdict === "red" ? "#c0492f" : r.verdict === "yellow" ? "#d98c1f" : "#2f8f5b"} /><span className="mono">{r.newCap > 0 ? fmtPct(r.util) : "—"}</span></div></td>
                <td><StatusPill s={r.verdict} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="bk-note" style={{ marginTop: 10 }}>Current = utilization today. Projected = after the new workload and any planned hires.</p>
      </div>
    </div>
  </>;
}

function Payroll({ data, M, createPayrun, syncPayrun, updatePayrunRow, setPayrunStatus, togglePayrunPaid, setAllPayrunPaid, delPayrun }) {
  const [ym, setYm] = useState(M.ym);
  const pr = (data.payruns || []).find((p) => p.month === ym);
  const label = monthOf(ym);
  const shiftYm = (delta) => { const [y, m] = ym.split("-").map(Number); const d = new Date(y, m - 1 + delta, 1); setYm(`${d.getFullYear()}-${pad2(d.getMonth() + 1)}`); };
  const rows = pr ? pr.rows : [];
  const refOnly = (r) => { const e = data.employees.find((x) => x.name === r.employee); return !!(e && e.countSalary === false); };
  const counted = rows.filter((r) => !refOnly(r) && !r.excluded);
  const excludedRows = rows.filter((r) => r.excluded);
  const refRows = rows.filter((r) => refOnly(r) && !r.excluded);
  const refCount = refRows.length;
  const total = counted.reduce((s, r) => s + (+r.payable || 0), 0);
  const baseTotal = counted.reduce((s, r) => s + (+r.base || 0), 0);
  const adjTotal = total - baseTotal;
  const paidCount = counted.filter((r) => r.paid).length;
  const pay = data.settings.payroll || {};
  const applyDed = !!pay.applyDeductions;
  const rowDeds = (r) => (Array.isArray(r.deductions) ? r.deductions : globalDeds(data.settings));
  const dedOf = (r) => dedSum(rowDeds(r));
  const netOf = (r) => (+r.payable || 0) - dedOf(r);
  const dedTotal = counted.reduce((s, r) => s + dedOf(r), 0);
  const netTotal = total - dedTotal;
  const locked = !!pr && pr.status !== "draft";
  const canPay = !!pr && pr.status !== "draft";
  const canExclude = !!pr && pr.status === "approved";
  const paidNet = counted.filter((r) => r.paid).reduce((s, r) => s + netOf(r), 0);
  const paidCountC = counted.filter((r) => r.paid).length;
  const paidPct = netTotal > 0 ? (paidNet / netTotal) * 100 : (paidCountC ? 100 : 0);
  const allSettled = counted.length > 0 && counted.every((r) => r.paid);
  const unpaidCount = counted.filter((r) => !r.paid).length;
  const excludeRow = (emp) => updatePayrunRow(pr.id, emp, { excluded: true, paid: false, paidDate: "" });
  const includeRow = (emp) => updatePayrunRow(pr.id, emp, { excluded: false });
  const showDed = applyDed || dedTotal > 0;
  const [payView, setPayView] = useState("run");
  const [slipEmp, setSlipEmp] = useState("");
  const [viewSlip, setViewSlip] = useState(null);
  const dlPdf = (mYm, row) => downloadPayslipPDF(data, mYm, row);
  const viewPdf = (mYm, row) => setViewSlip({ ym: mYm, r: row });
  const headers = showDed
    ? ["Employee", "Department", "Base salary", "Payable", "Adjustment", "Deductions", "Net pay", "Status", "Reason / note", "Paid date"]
    : ["Employee", "Department", "Base salary", "Payable", "Adjustment", "Status", "Reason / note", "Paid date"];
  const statusOf = (r) => (r.excluded ? "Excluded" : r.paid ? "Paid" : "Unpaid");
  const reasonOf = (r) => (r.excluded ? (r.excludeReason || "") : (r.note || ""));
  const exportRows = () => rows.map((r) => showDed
    ? [r.employee, r.dept, r.base, r.excluded ? 0 : r.payable, r.excluded ? 0 : (+r.payable || 0) - (+r.base || 0), r.excluded ? 0 : dedOf(r), r.excluded ? 0 : netOf(r), statusOf(r), reasonOf(r), r.paidDate || ""]
    : [r.employee, r.dept, r.base, r.excluded ? 0 : r.payable, r.excluded ? 0 : (+r.payable || 0) - (+r.base || 0), statusOf(r), reasonOf(r), r.paidDate || ""]);
  const STEPS = ["draft", "approved", "paid"];
  const stepIdx = pr ? STEPS.indexOf(pr.status) : -1;

  return <>
    {viewSlip && <PayslipModal data={data} ym={viewSlip.ym} r={viewSlip.r} onClose={() => setViewSlip(null)} onDownload={() => dlPdf(viewSlip.ym, viewSlip.r)} />}
    <div className="bk-segwrap bk-paytabs">
      <button className={"bk-segbtn" + (payView === "run" ? " on" : "")} onClick={() => setPayView("run")}>Pay runs</button>
      <button className={"bk-segbtn" + (payView === "slips" ? " on" : "")} onClick={() => setPayView("slips")}>Payslips</button>
    </div>
    {payView === "slips" ? <PayslipBrowser data={data} viewPdf={viewPdf} dlPdf={dlPdf} dedOf={dedOf} slipEmp={slipEmp} setSlipEmp={setSlipEmp} /> : <>
    <div className="bk-payhead">
      <div className="bk-monthnav">
        <button className="bk-icon-btn" onClick={() => shiftYm(-1)} title="Previous month"><ChevronRight size={16} style={{ transform: "rotate(180deg)" }} /></button>
        <b>{label}</b>
        <button className="bk-icon-btn" onClick={() => shiftYm(1)} title="Next month"><ChevronRight size={16} /></button>
      </div>
    </div>

    {!pr ? (
      <div className="bk-card bk-panel bk-paycta">
        <div className="bk-gate-icon"><IndianRupee size={26} /></div>
        <h3>No payrun for {label}</h3>
        <p>Create a payrun to snapshot the active team and their current salaries for this month. You can then set each person's payable amount, add a note, approve it, and mark salaries paid with a date — all kept as a monthly record.</p>
        <button className="bk-login-btn" style={{ width: "auto", padding: "12px 24px" }} onClick={() => createPayrun(ym)}><Plus size={16} /> Create {label} payrun</button>
      </div>
    ) : (
      <>
        <div className="bk-card bk-payrun-head">
          <div className="bk-paysteps">
            {STEPS.map((st, i) => (
              <React.Fragment key={st}>
                {i > 0 && <span className={"bk-payline" + (i <= stepIdx ? " done" : "")} />}
                <span className={"bk-paystep" + (i === stepIdx ? " cur" : "") + (i < stepIdx ? " done" : "")}>{st}</span>
              </React.Fragment>
            ))}
          </div>
          <div className="bk-payrun-headact">
            {pr.status === "draft" && <button className="bk-login-btn bk-slipdl" onClick={() => setPayrunStatus(pr.id, "approved")}><Check size={16} /> Approve payrun</button>}
            {pr.status === "approved" && <><button className="bk-minibtn" onClick={() => setPayrunStatus(pr.id, "draft")}>Back to draft</button><button className="bk-login-btn bk-slipdl" disabled={!allSettled} title={allSettled ? "Complete the run" : `Mark the ${unpaidCount} remaining employee${unpaidCount === 1 ? "" : "s"} paid (or exclude them) first`} onClick={() => { if (allSettled) setPayrunStatus(pr.id, "paid"); }}><IndianRupee size={15} /> Mark run as paid</button></>}
            {pr.status === "paid" && <><span className="bk-paydone"><CheckCircle2 size={16} /> Run paid</span><button className="bk-minibtn" onClick={() => setPayrunStatus(pr.id, "approved")}>Reopen</button></>}
          </div>
        </div>

        <div className="bk-paykpis">
          <div className="bk-paykpi"><span>Gross payable</span><b>{fmtINR(total)}</b><em>{counted.length} on payroll{refCount ? ` · ${refCount} reference` : ""}</em></div>
          {showDed && <div className="bk-paykpi"><span>Deductions</span><b>{fmtINR(dedTotal)}</b><em>statutory &amp; custom</em></div>}
          <div className="bk-paykpi hl"><span>Net payable</span><b>{fmtINR(netTotal)}</b><em>{showDed ? "after deductions" : "no deductions"}</em></div>
          <div className="bk-paykpi">
            <span>Settled</span><b>{fmtINR(paidNet)}</b><em>{paidCountC}/{counted.length} paid{adjTotal !== 0 ? ` · adj ${adjTotal > 0 ? "+" : ""}${fmtINR(adjTotal)}` : ""}</em>
            <div className="bk-payprog"><i style={{ width: `${Math.min(100, Math.max(0, Math.round(paidPct)))}%` }} /></div>
          </div>
        </div>

        <div className="bk-card bk-panel">
          <div className="bk-panel-head">
            <h3>{label} payrun <span className={"bk-paypill " + pr.status} style={{ marginLeft: 8 }}>{pr.status}{pr.status !== "draft" && ym === M.ym ? " · feeding expenses" : ""}</span></h3>
            <div className="bk-payacts">
              {pr.status === "draft" && <button className="bk-minibtn" onClick={() => syncPayrun(pr.id)} title="Add new joiners and drop departed staff, keeping your edits">⟳ Sync team</button>}
              <button className="bk-expbtn" onClick={() => exportXLS(`Payroll-${label}`, headers, exportRows())}><Download size={14} /> Excel</button>
              <button className="bk-expbtn" onClick={() => exportCSV(`Payroll-${label}`, headers, exportRows())}><Download size={14} /> CSV</button>
            </div>
          </div>
          {locked && <p className="bk-note" style={{ margin: "0 0 12px" }}>This run is <b>{pr.status}</b> — payable amounts are locked to preserve the record. {pr.status === "approved" ? "Tick each person as you settle their salary, then mark the whole run paid." : "Reopen the run if you need to change figures."}</p>}
          <div className="bk-tablewrap">
            <table className="bk-table bk-paytable">
              <thead><tr>
                <th>Employee</th><th className="r">Payable</th><th className="r">Net pay</th><th className="c">Paid</th><th className="c">Actions</th>
              </tr></thead>
              <tbody>
                {rows.map((r) => {
                  const adj = (+r.payable || 0) - (+r.base || 0);
                  const ref = refOnly(r);
                  if (r.excluded) {
                    return <tr key={r.employee} className="bk-payrow-ex">
                      <td><div className="bk-empcell-av"><div className="bk-avatar xs" style={{ background: "#b6c2d1" }}>{r.employee.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}</div><div className="bk-empcell2"><b>{r.employee}<span className="bk-extag">excluded</span></b><span>{r.dept}</span></div></div></td>
                      <td colSpan={3}><input className="bk-exreason" value={r.excludeReason || ""} placeholder="Reason for excluding (e.g. unpaid leave, resigned, on hold)…" onChange={(e) => updatePayrunRow(pr.id, r.employee, { excludeReason: e.target.value })} disabled={!canExclude} /></td>
                      <td className="c">{canExclude && <button className="bk-icon-btn" title="Add back to this run" onClick={() => includeRow(r.employee)}><Undo2 size={15} /></button>}</td>
                    </tr>;
                  }
                  return <tr key={r.employee} className={(r.paid ? "bk-payrow-paid" : "") + (ref ? " bk-payrow-ref" : "")}>
                    <td><div className="bk-empcell-av"><div className="bk-avatar xs" style={{ background: DEPT_COLORS[r.dept] || "#1f6feb" }}>{r.employee.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}</div><div className="bk-empcell2"><b>{r.employee}{ref && <span className="bk-reftag" title="Salary marked reference-only — kept on the payslip but excluded from the run total &amp; company expenses">reference</span>}{r.exit && <span className="bk-exitag" title={r.note || "Final settlement"}>final settlement</span>}</b><span>{r.dept}{r.exit && r.paidDays != null ? ` · ${r.paidDays}/${r.paidDays + (r.lopDays || 0)} days worked` : ""}</span></div></div></td>
                    <td className="r">
                      {locked ? <span className="mono bk-paystrong">{fmtINR(r.payable)}</span> : <input className="bk-payinput" type="number" value={r.payable} onChange={(e) => updatePayrunRow(pr.id, r.employee, { payable: e.target.value === "" ? 0 : +e.target.value })} />}
                      <div className="bk-paysub">base {fmtINR(r.base)}{adj !== 0 && <em style={{ color: adj > 0 ? "#1f6f43" : "#b03a21" }}> · {adj > 0 ? "+" : ""}{fmtINR(adj)}{r.exit ? " pro-rated" : ""}</em>}</div>
                    </td>
                    <td className="r">
                      <span className="mono bk-paystrong">{fmtINR(netOf(r))}</span>
                      {showDed && dedOf(r) > 0 && <div className="bk-paysub" title={rowDeds(r).map((c) => `${c.name}${c.type === "percent" && c.rate ? ` (${c.rate}%)` : ""}: ${fmtINR(c.amount)}`).join("\n")}>incl. −{fmtINR(dedOf(r))} ded.</div>}
                    </td>
                    <td className="c">
                      {!canPay ? <span className="bk-paywait">awaiting approval</span>
                        : !r.paid ? <button className="bk-markpaid" onClick={() => togglePayrunPaid(pr.id, r.employee)}><IndianRupee size={13} /> Mark paid</button>
                        : <div className="bk-paidset">
                            <span className="bk-paidpill"><Check size={12} /> Paid</span>
                            <label className="bk-paidon">on <input type="date" value={r.paidDate || todayISO()} onChange={(e) => updatePayrunRow(pr.id, r.employee, { paidDate: e.target.value })} /></label>
                            <button className="bk-undopaid" title="Mark as unpaid" onClick={() => togglePayrunPaid(pr.id, r.employee)}>Undo</button>
                          </div>}
                    </td>
                    <td className="c"><div className="bk-slipbtns">
                      {r.paid ? <>
                        <button className="bk-icon-btn" title="View payslip" onClick={() => viewPdf(ym, r)}><Eye size={15} /></button>
                        <button className="bk-icon-btn" title="Download PDF" onClick={() => dlPdf(ym, r)}><Download size={15} /></button>
                      </> : canExclude ? <button className="bk-exbtn" title="Exclude from this run — they won't be paid and won't count in the total" onClick={() => excludeRow(r.employee)}><Ban size={13} /> Exclude</button>
                        : <button className="bk-exbtn is-disabled" disabled title={pr.status === "draft" ? "Approve the payrun first — you can only exclude people once the run is approved." : "This run is closed."}><Ban size={13} /> Exclude</button>}
                    </div></td>
                  </tr>;
                })}
              </tbody>
              <tfoot><tr><td><b>Total</b><div className="bk-paysub">{counted.length} on payroll{excludedRows.length ? ` · ${excludedRows.length} excluded` : ""}{refCount ? ` · ${refCount} reference` : ""}</div></td><td className="r mono"><b>{fmtINR(total)}</b></td><td className="r mono"><b>{fmtINR(netTotal)}</b></td><td className="c"><span className="bk-paysub">{paidCountC}/{counted.length} paid</span></td><td></td></tr></tfoot>
            </table>
          </div>
          <div className="bk-payfoot">
            {canPay && <button className="bk-minibtn" onClick={() => setAllPayrunPaid(pr.id, unpaidCount > 0)}>{unpaidCount > 0 ? "Mark everyone paid" : "Mark everyone unpaid"}</button>}
            <button className="bk-minibtn bk-danger" onClick={() => { if (confirm(`Delete the ${label} payrun? This can't be undone.`)) delPayrun(pr.id); }}><Trash2 size={14} /> Delete payrun</button>
          </div>
          <p className="bk-note" style={{ marginTop: 8 }}>Once <b>Approved</b> or <b>Paid</b>, this run's total payable (<b>{fmtINR(total)}</b>) becomes {label}'s salary figure in <b>Finances</b> for that month, replacing the live profile-salary total — drafts keep using profile salaries. <b>Excluded</b> people and <b>reference-only</b> salaries are left out of the total, and the run can only be completed once everyone else is marked paid.</p>
          {Array.isArray(pr.log) && pr.log.length > 0 && (
            <details className="bk-auditbox">
              <summary><Clock size={13} /> Audit trail · {pr.log.length} {pr.log.length === 1 ? "entry" : "entries"}{pr.approvedBy ? ` · approved by ${pr.approvedBy}` : ""}{pr.paidBy ? ` · closed by ${pr.paidBy}` : ""}</summary>
              <div className="bk-auditlist">
                {[...pr.log].reverse().map((l, i) => (<div key={i} className="bk-auditrow"><span className="bk-audit-d">{l.at}</span><span className="bk-audit-by">{l.by}</span><span className="bk-audit-x">{l.detail}</span></div>))}
              </div>
            </details>
          )}
        </div>
      </>
    )}
    </>}
  </>;
}

function openPayslip(data, ym, r) {
  const html = payslipHTML(data, ym, r);
  try {
    const w = window.open("", "_blank");
    if (w && w.document) { w.document.open(); w.document.write(html); w.document.close(); return; }
  } catch (e) {}
  try {
    const ifr = document.createElement("iframe");
    ifr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(ifr);
    const d = ifr.contentWindow.document; d.open(); d.write(html); d.close();
    setTimeout(() => { try { ifr.contentWindow.focus(); ifr.contentWindow.print(); } catch (e) {} setTimeout(() => { try { document.body.removeChild(ifr); } catch (e) {} }, 2000); }, 450);
    return;
  } catch (e) {}
  triggerDownload(new Blob([html], { type: "text/html" }), `Payslip-${r.employee.replace(/\s+/g, "_")}-${ym}.html`);
}

function clientReportHTML(data, clientName, ym) {
  const S = data.settings || {};
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const client = (data.clients || []).find((c) => c.name === clientName) || { name: clientName };
  const commits = (data.commitments || []).filter((c) => c.client === clientName);
  const tasks = (data.tasks || []).filter((t) => t.client === clientName && ymOf(t.due) === ym && t.approval !== "rejected" && t.approval !== "pending");
  const doneOf = (del) => tasks.filter((t) => t.deliverable === del && t.status === "Done").length;
  const wipOf = (del) => tasks.filter((t) => t.deliverable === del && t.status !== "Done").length;
  const committedDels = new Set(commits.map((c) => c.deliverable));
  const rows = commits.map((c) => { const done = doneOf(c.deliverable); const committed = +c.qty || 0; const wip = wipOf(c.deliverable); const pct = committed ? Math.min(100, Math.round(done / committed * 100)) : (done ? 100 : 0); return { name: c.deliverable, committed, done, wip, pct }; });
  const extra = [...new Set(tasks.filter((t) => !committedDels.has(t.deliverable)).map((t) => t.deliverable))].map((del) => ({ name: del, committed: 0, done: doneOf(del), wip: wipOf(del), pct: 100, extra: true }));
  const all = [...rows, ...extra];
  const totC = rows.reduce((s, r) => s + r.committed, 0), totD = all.reduce((s, r) => s + r.done, 0);
  const overall = totC ? Math.min(100, Math.round(rows.reduce((s, r) => s + r.done, 0) / totC * 100)) : 0;
  const company = (S.payroll && S.payroll.company) || S.company || "Brand Katha";
  const bar = (p) => `<div style="background:#eef2f7;border-radius:6px;height:8px;width:120px;overflow:hidden;display:inline-block;vertical-align:middle"><div style="height:8px;width:${p}%;background:${p >= 100 ? "#2f8f5b" : p >= 60 ? "#1f6feb" : "#d98c1f"}"></div></div>`;
  const tr = (r) => `<tr><td>${esc(r.name)}${r.extra ? ' <span style="font-size:10px;color:#8a6d1f;background:#fdf2d6;border-radius:4px;padding:1px 5px">additional</span>' : ""}</td><td style="text-align:center">${r.committed || "—"}</td><td style="text-align:center"><b>${r.done}</b></td><td style="text-align:center;color:#6b829c">${r.wip || "—"}</td><td>${bar(r.pct)} <span style="font-size:12px;color:#33506f">${r.pct}%</span></td></tr>`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(clientName)} — ${esc(monthOf(ym))} Report</title>
  <style>*{box-sizing:border-box}body{font-family:'Segoe UI',Roboto,Arial,sans-serif;color:#1c2b3a;margin:0;padding:40px;background:#fff}
  .wrap{max-width:760px;margin:0 auto}.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #0b2545;padding-bottom:16px;margin-bottom:8px}
  .co{font-size:22px;font-weight:800;color:#0b2545}.sub{color:#6b829c;font-size:13px;margin-top:2px}
  h1{font-size:17px;margin:18px 0 2px}.meta{color:#6b829c;font-size:13px;margin-bottom:18px}
  table{width:100%;border-collapse:collapse;font-size:13px}th{text-align:left;background:#f2f6fc;color:#33506f;font-size:11px;text-transform:uppercase;letter-spacing:.04em;padding:9px 10px}
  td{padding:10px;border-bottom:1px solid #e1e8f0}th:nth-child(2),th:nth-child(3),th:nth-child(4){text-align:center}
  .summary{display:flex;gap:14px;margin:18px 0}.kpi{flex:1;border:1px solid #e1e8f0;border-radius:10px;padding:12px 14px}.kpi span{display:block;font-size:11px;color:#6b829c;text-transform:uppercase;letter-spacing:.04em}.kpi b{font-size:20px;color:#0b2545}
  .ft{margin-top:24px;color:#90a0b3;font-size:11px;border-top:1px solid #e1e8f0;padding-top:12px}
  @media print{body{padding:0}}</style></head>
  <body><div class="wrap">
    <div class="hd"><div><div class="co">${esc(company)}</div><div class="sub">Monthly Delivery Report</div></div><div style="text-align:right"><div style="font-size:15px;font-weight:700">${esc(clientName)}</div><div class="sub">${esc(monthOf(ym))}</div></div></div>
    <h1>Deliverables — delivered vs committed</h1>
    <div class="meta">${client.scope ? esc(client.scope) + " · " : ""}${client.retainer ? "Retainer " + (S.currency || "₹") + Number(client.retainer).toLocaleString("en-IN") + "/mo" : ""}</div>
    <div class="summary"><div class="kpi"><span>Committed</span><b>${totC}</b></div><div class="kpi"><span>Delivered</span><b>${totD}</b></div><div class="kpi"><span>Completion</span><b>${overall}%</b></div></div>
    <table><thead><tr><th>Deliverable</th><th>Committed</th><th>Delivered</th><th>In progress</th><th>Progress</th></tr></thead><tbody>${all.map(tr).join("") || '<tr><td colspan="5" style="text-align:center;color:#90a0b3;padding:24px">No activity recorded this month.</td></tr>'}</tbody></table>
    <div class="ft">Generated ${esc(todayISO())} by ${esc(company)}. Figures reflect tasks marked done for ${esc(monthOf(ym))}.</div>
  </div></body></html>`;
}
function openClientReport(data, clientName, ym) {
  const html = clientReportHTML(data, clientName, ym);
  try { const w = window.open("", "_blank"); if (w && w.document) { w.document.open(); w.document.write(html); w.document.close(); return; } } catch (e) {}
  triggerDownload(new Blob([html], { type: "text/html" }), `Report-${clientName.replace(/\s+/g, "_")}-${ym}.html`);
}

function PayslipModal({ data, ym, r, onClose, onDownload }) {
  const ref = React.useRef(null);
  const html = payslipHTML(data, ym, r);
  const doPrint = () => { try { const w = ref.current && ref.current.contentWindow; if (w) { w.focus(); w.print(); } } catch (e) {} };
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head">
          <b>Payslip — {r.employee} · {monthOf(ym)}</b>
          <div className="bk-modal-acts">
            <button className="bk-minibtn" onClick={doPrint}><Printer size={14} /> Print</button>
            <button className="bk-login-btn bk-slipdl" onClick={onDownload}><Download size={14} /> Download PDF</button>
            <button className="bk-icon-btn" onClick={onClose} title="Close"><X size={16} /></button>
          </div>
        </div>
        <div className="bk-modal-body"><iframe ref={ref} title="payslip" srcDoc={html} className="bk-slipframe" /></div>
      </div>
    </div>
  );
}

function PayslipBrowser({ data, viewPdf, dlPdf, dedOf, slipEmp, setSlipEmp }) {
  const emps = [...new Set((data.payruns || []).flatMap((p) => p.rows.map((r) => r.employee)))].sort();
  const sel = slipEmp && emps.includes(slipEmp) ? slipEmp : (emps[0] || "");
  const months = (data.payruns || []).filter((p) => p.rows.some((r) => r.employee === sel)).map((p) => ({ p, r: p.rows.find((r) => r.employee === sel) })).sort((a, b) => (a.p.month < b.p.month ? 1 : -1));
  return (
    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Payslips by employee</h3>{emps.length > 0 && <span className="bk-tag">{months.length} month{months.length === 1 ? "" : "s"}</span>}</div>
      {emps.length === 0 ? <div className="bk-empty">No payruns yet. Create a payrun under “Pay runs” first — payslips then appear here for each employee, month by month.</div> : <>
        <label className="bk-field bk-field-inline" style={{ maxWidth: 340 }}><span>Employee</span><select value={sel} onChange={(e) => setSlipEmp(e.target.value)}>{emps.map((n) => <option key={n}>{n}</option>)}</select></label>
        <div className="bk-sliplist">
          {months.length === 0 ? <div className="bk-empty">No payslips for this employee yet.</div> : months.map(({ p, r }) => {
            const gross = +r.payable || 0, ded = dedOf(r), net = gross - ded;
            return (
              <div key={p.id} className="bk-sliprow">
                <div className="bk-slipmon"><b>{monthOf(p.month)}</b><span className={"bk-paypill " + p.status}>{p.status}</span></div>
                <div className="bk-slipfigs"><span>Gross<b>{fmtINR(gross)}</b></span><span>Deductions<b>{fmtINR(ded)}</b></span><span>Net pay<b>{fmtINR(net)}</b></span>{r.paidDate && <span>Paid on<b>{r.paidDate}</b></span>}</div>
                <div className="bk-slipbtns">
                  {r.paid && !r.excluded ? <>
                    <button className="bk-minibtn" onClick={() => viewPdf(p.month, r)}><Eye size={14} /> View</button>
                    <button className="bk-login-btn bk-slipdl" onClick={() => dlPdf(p.month, r)}><Download size={15} /> PDF</button>
                  </> : <span className="bk-slipwait" title={r.excluded ? "Excluded from this run" : "A payslip is issued only after the salary is marked paid."}><Clock size={13} /> {r.excluded ? "Excluded" : "Awaiting payment"}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </>}
    </div>
  );
}

function Finances({ data, M, onExp, addExp, delExp, onRev, addRev, delRev }) {
  const expCols = [{ key: "name", label: "Expense", w: "60%" }, { key: "amount", label: "Monthly Amount", type: "number", w: "40%" }];
  const revCols = [{ key: "name", label: "Revenue Stream", w: "60%" }, { key: "amount", label: "Monthly Amount", type: "number", w: "40%" }];
  return <>
    <div className="bk-grid-stats">
      <StatCard label="Total Revenue" value={fmtINR(M.totalRevenue)} accent="#1f6f43" />
      <StatCard label="Total Cost" value={fmtINR(M.totalExpenses)} accent="#c0492f" />
      <StatCard label="Net Profit" value={fmtINR(M.netProfit)} sub={fmtPct(M.margin) + " margin"} accent={M.netProfit >= 0 ? "#1f6f43" : "#b03a21"} />
    </div>
    <div className="bk-grid-2">
      <div>
        <h3 className="bk-sub">Operating Expenses</h3>
        <p className="bk-note bk-tip">Salaries (<b>{fmtINR(M.salaries)}</b>) are {M.salarySource === "profiles" ? <>summed live from active team profiles. Create &amp; approve a payrun in <b>Payroll</b> to record exact paid amounts for {monthOf(M.ym)}.</> : <>taken from the <b>{monthOf(M.ym)}</b> payrun ({M.salarySource}) and added automatically.</>}</p>
        <DataTable rows={data.expenses} columns={expCols} onCell={onExp} onAdd={addExp} onDelete={delExp} blank={{ name: "New Expense", amount: 0 }} />
      </div>
      <div>
        <h3 className="bk-sub">Non-Retainer Revenue</h3>
        <p className="bk-note bk-tip">Retainer revenue ({fmtINR(M.retainerRev)}) comes from active clients. Add one-off project/website income here.</p>
        <DataTable rows={data.otherRevenue} columns={revCols} onCell={onRev} onAdd={addRev} onDelete={delRev} blank={{ name: "New Revenue", amount: 0 }} />
      </div>
    </div>
  </>;
}

function ApprovalsSettings({ data, setSetting }) {
  const S = data.settings;
  const ap = S.approvals || {};
  const isOn = (type, role) => !!(ap[type] && ap[type][role]);
  const toggle = (type, role) => { const cur = ap[type] || {}; setSetting("approvals", { ...ap, [type]: { ...cur, [role]: !cur[role] } }); };
  return (
    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Approvals</h3><span className="bk-tag">who needs sign-off</span></div>
      <p className="bk-note bk-tip">Decide whose actions need a senior's approval before they count. Tick a role under an action to require approval whenever <b>that role</b> does it. The <b>owner</b> is never gated. Anything pending shows up in the <b>Approvals</b> tab and stays out of reports until approved — but a person can still mark their work done while it waits.</p>
      <table className="bk-table bk-read bk-apptable">
        <thead><tr><th>Action</th>{APPROVAL_ROLES.map(([k, l]) => <th key={k} className="c">{l}</th>)}</tr></thead>
        <tbody>{APPROVAL_TYPES.map(([k, label, desc]) => (
          <tr key={k}>
            <td><b>{label}</b><div className="bk-rownote">{desc}</div></td>
            {APPROVAL_ROLES.map(([rk]) => (
              <td key={rk} className="c"><input type="checkbox" className="bk-apptoggle" checked={isOn(k, rk)} onChange={() => toggle(k, rk)} /></td>
            ))}
          </tr>
        ))}</tbody>
      </table>
      <p className="bk-note" style={{ marginTop: 12, marginBottom: 0 }}>Official hours are <b>{S.loginTime || "10:00"}–{S.logoutTime || "19:00"}</b> (set in <b>Settings → Attendance</b>). Overtime, late check-in and early-checkout rules use these times.</p>
      <div className="bk-repappr">
        <div className="bk-repappr-h"><ClipboardCheck size={15} /> Daily report sign-off</div>
        <p className="bk-note" style={{ margin: "0 0 12px", fontSize: 12.5 }}>Choose whether daily reports need a senior's approval. The owner is never gated.</p>
        <label className="bk-repappr-row">
          <div><b>Initial report approval</b><span>A freshly submitted report waits for approval — and the person can't check out until it's approved.</span></div>
          <input type="checkbox" className="bk-apptoggle" checked={!!(S.reportApproval && S.reportApproval.initial)} onChange={() => setSetting("reportApproval", { ...(S.reportApproval || {}), initial: !(S.reportApproval && S.reportApproval.initial) })} />
        </label>
        <label className="bk-repappr-row">
          <div><b>Edited report approval</b><span>Changes to an already-submitted report (adding, excluding tasks, or note edits) go for approval before they take effect.</span></div>
          <input type="checkbox" className="bk-apptoggle" checked={!(S.reportApproval && S.reportApproval.edited === false)} onChange={() => setSetting("reportApproval", { ...(S.reportApproval || {}), edited: !!(S.reportApproval && S.reportApproval.edited === false) })} />
        </label>
      </div>
    </div>
  );
}

const SETTINGS_TABS = [
  ["general", "General", SettingsIcon], ["clients", "Clients", Briefcase], ["deliverables", "Deliverables", Package], ["finances", "Finances", Wallet], ["appearance", "Branding & Theme", Palette], ["dashboard", "Dashboard", LayoutDashboard], ["modules", "Modules", LayoutDashboard], ["users", "Users & Roles", UserCog], ["roles", "Role Templates", Shield], ["approvals", "Approvals", ClipboardCheck],
  ["tasks", "Tasks & Targets", ListChecks], ["capacity", "Capacity", Gauge], ["attendance", "Attendance", CalendarClock],
  ["departments", "Departments", Building2], ["finance", "Finance Ratios", Wallet], ["payroll", "Payroll", IndianRupee], ["reports", "Reports", Download], ["security", "Security & Data", Lock],
];
// grouped for a cleaner, bifurcated settings rail
const SETTINGS_GROUPS = [
  ["Company", ["general", "appearance", "dashboard"]],
  ["Operations", ["clients", "deliverables", "tasks", "capacity", "attendance", "departments"]],
  ["People & access", ["users", "roles", "modules", "approvals"]],
  ["Finance", ["payroll", "finances", "finance"]],
  ["System", ["reports", "security"]],
];

function SettingsView({ data, setSetting, M, isOwner, toggleModule, toggleRolePerm, addDept, delDept, addUser, updateEmp, setAccess, togglePerm, onCellEmp, onDeleteEmp, addHoliday, delHoliday, toggleWeekend, clearLoginLog, randomizeDefaultPins, initialTab, clientsNode, deliverablesNode, financesNode, lifecycle }) {
  const S = data.settings;
  const OWNER_ONLY = ["modules", "roles", "approvals"]; // only the owner can manage module access / role templates / approval rules
  const visibleTabs = SETTINGS_TABS.filter(([k]) => isOwner || !OWNER_ONLY.includes(k));
  const safeInitial = visibleTabs.some(([k]) => k === initialTab) ? initialTab : "general";
  const [tab, setTab] = useState(safeInitial || "general");
  const [newDept, setNewDept] = useState("");
  const [newHol, setNewHol] = useState({ date: "", name: "" });
  const num = (k, label, step = "0.05", pct = false, hint = "") => (
    <label className="bk-field"><span>{label}</span>
      <input type="number" step={step} value={S[k] ?? ""} onChange={(e) => setSetting(k, e.target.value === "" ? "" : +e.target.value)} />
      {pct ? <em className="bk-hint">{fmtPct(S[k])}</em> : hint ? <em className="bk-hint">{hint}</em> : null}
    </label>
  );
  const txt = (k, label, hint = "") => (
    <label className="bk-field"><span>{label}</span>
      <input value={S[k] ?? ""} onChange={(e) => setSetting(k, e.target.value)} />
      {hint ? <em className="bk-hint">{hint}</em> : null}
    </label>
  );
  const toggle = (k, label, hint) => (
    <button className={"bk-toggle" + (S[k] ? " on" : "")} onClick={() => setSetting(k, !S[k])}>
      <span className="bk-toggle-sw" /><span><b>{label}</b>{hint ? <em>{hint}</em> : null}</span>
    </button>
  );

  return <>
    <div className="bk-settings">
      <div className="bk-settabs">
        {SETTINGS_GROUPS.map(([gname, keys]) => {
          const items = keys.filter((k) => visibleTabs.some(([vk]) => vk === k));
          if (!items.length) return null;
          return (
            <div key={gname} className="bk-setgroup">
              <div className="bk-setgroup-h">{gname}</div>
              {items.map((k) => { const t = SETTINGS_TABS.find(([tk]) => tk === k); if (!t) return null; const Icon = t[2]; return (
                <button key={k} className={"bk-settab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}><Icon size={16} /> {t[1]}</button>
              ); })}
            </div>
          );
        })}
      </div>
      <div className="bk-setbody">

        {tab === "general" && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>General &amp; Company</h3></div>
            <div className="bk-form-grid">
              {txt("company", "Company name")}
              {txt("currency", "Currency symbol", "shown on financial figures")}
              {txt("currentMonth", "Current reporting month", "format: Mmm-YYYY (e.g. Jun-2026)")}
            </div>
            <p className="bk-note" style={{ marginTop: 10 }}>Working days are calculated automatically — calendar days for the month minus the weekends and holidays you set in <b>Settings → Attendance</b>. This month has <b>{M.wd}</b> working days.</p>
          </div>
        )}

        {tab === "appearance" && <AppearanceSettings data={data} setSetting={setSetting} />}

        {tab === "clients" && clientsNode}
        {tab === "deliverables" && deliverablesNode}
        {tab === "finances" && financesNode}

        {tab === "payroll" && <PayrollSettings data={data} setSetting={setSetting} />}

        {tab === "dashboard" && <DashboardSettings data={data} setSetting={setSetting} />}

        {tab === "users" && (
          <UsersAdmin data={data} isOwner={isOwner} addUser={addUser} updateEmp={updateEmp} setAccess={setAccess} togglePerm={togglePerm} onCell={onCellEmp} onDelete={onDeleteEmp} lifecycle={lifecycle} />
        )}

        {tab === "modules" && isOwner && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>Modules</h3><span className="bk-tag">turn features on / off app-wide</span></div>
            <p className="bk-note bk-tip">Switch any module off to hide it everywhere — from the sidebar, from managers, and from employee workspaces. Dashboard, Users and Settings always stay on for admins.</p>
            <div className="bk-modgrid">
              {MODULE_LIST.map(([k, label]) => (
                <button key={k} className={"bk-modtile" + (moduleOn(S, k) ? " on" : "")} onClick={() => toggleModule(k)}>
                  <span className="bk-toggle-sw" /><span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "roles" && isOwner && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>Role permission templates</h3><span className="bk-tag">owner only</span></div>
            <p className="bk-note bk-tip">These templates decide which modules each role can reach. As the <b>owner</b> you can deselect modules for <b>Admins</b> and <b>Managers</b> here — the change applies to everyone with that role. The <b>owner</b> always keeps full access, and only the owner can manage these access settings. <b>Employees</b> always get the personal workspace only.</p>
            <div className="bk-rolecols">
              <div>
                <div className="bk-rolehd"><span className="bk-rolebadge r-admin">Admin</span> modules</div>
                <div className="bk-permgrid">
                  {ALL_PERMS.map((p) => {
                    const on = ((S.rolePerms && S.rolePerms.admin) || []).includes(p);
                    return <button key={p} className={"bk-permchip" + (on ? " on" : "")} onClick={() => toggleRolePerm("admin", p)}>{on ? <Check size={13} /> : <Plus size={13} />} {TITLES[p] || p}</button>;
                  })}
                </div>
              </div>
              <div>
                <div className="bk-rolehd"><span className="bk-rolebadge r-manager">Manager</span> default modules</div>
                <div className="bk-permgrid">
                  {ALL_PERMS.filter((p) => p !== "users" && p !== "settings").map((p) => {
                    const on = ((S.rolePerms && S.rolePerms.manager) || []).includes(p);
                    return <button key={p} className={"bk-permchip" + (on ? " on" : "")} onClick={() => toggleRolePerm("manager", p)}>{on ? <Check size={13} /> : <Plus size={13} />} {TITLES[p] || p}</button>;
                  })}
                </div>
              </div>
              <div>
                <div className="bk-rolehd"><span className="bk-rolebadge r-member">Employee</span> personal workspace</div>
                <div className="bk-permgrid bk-locked">
                  {["My Home", "Today's Tasks", "Planner", "Daily Report", "My Performance"].map((p) => <div key={p} className="bk-permchip on locked"><Check size={13} /> {p}</div>)}
                </div>
              </div>
            </div>
            <div className="bk-form-grid" style={{ marginTop: 16 }}>
              <label className="bk-field"><span>Default role for new users</span>
                <select value={S.defaultRole} onChange={(e) => setSetting("defaultRole", e.target.value)}>{ROLE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              </label>
              {txt("defaultPin", "Default login PIN for new users")}
            </div>
          </div>
        )}

        {tab === "approvals" && isOwner && <ApprovalsSettings data={data} setSetting={setSetting} />}

        {tab === "tasks" && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>Tasks &amp; Targets</h3><span className="bk-tag">daily performance model</span></div>
            <p className="bk-note bk-tip">Anyone can log tasks in real time; a manager sets each person's daily target. A task counts only when its status is <b>Done</b>. Each day is scored on the tasks <b>due that day</b>; unfinished tasks roll into a separate <b>Carry-Forward</b> bucket, and anything completed beyond target counts as <b>Extra</b>. Per-person targets are set in the Tasks &amp; Targets module.</p>
            <div className="bk-form-grid">
              {num("defaultDailyTarget", "Default daily task target", "1", false, "used when an employee has no custom target")}
              {num("workingHoursPerDay", "Working hours per day", "1", false, "used to weight client cost by task effort (default 8)")}
            </div>
          </div>
        )}

        {tab === "capacity" && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>Capacity Rules</h3></div>
            <p className="bk-note bk-tip">Each person's monthly capacity = their <b>daily target × working days</b> (set working days in General, and targets in Tasks &amp; Targets → Targets). The thresholds below colour the utilization status across Capacity, Performance and the Hiring simulator.</p>
            <div className="bk-form-grid">
              {num("greenT", "Healthy below", "0.05", true, "amber once utilization passes this")}
              {num("redT", "Overloaded above", "0.05", true, "red once utilization passes this")}
            </div>
          </div>
        )}

        {tab === "attendance" && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>Attendance</h3></div>
            <p className="bk-note bk-tip">Set the expected hours and which days count as working days. Login/logout times are <b>reference only</b> — they drive the late / on-time mark but change no numbers. Weekends and holidays are excluded from working days and from absence everywhere.</p>
            <div className="bk-form-grid">
              <label className="bk-field"><span>Login time</span><TimeField value={S.loginTime || ""} onChange={(v) => setSetting("loginTime", v)} /><em className="bk-hint">check-ins after this are flagged late</em></label>
              <label className="bk-field"><span>Logout time</span><TimeField value={S.logoutTime || ""} onChange={(v) => setSetting("logoutTime", v)} /><em className="bk-hint">end-of-day reference</em></label>
            </div>

            <div className="bk-subhead">Weekends</div>
            <p className="bk-note bk-tip">Pick which days of the week are non-working. These never count as absent and are excluded from capacity.</p>
            <div className="bk-weekchips">
              {DOW_LABEL.map((lbl, i) => (
                <button key={i} className={"bk-weekchip" + ((S.weekendDays || []).includes(i) ? " on" : "")} onClick={() => toggleWeekend(i)}>{lbl}</button>
              ))}
            </div>

            <div className="bk-subhead">Holidays</div>
            <p className="bk-note bk-tip">Add company holidays by date. A holiday behaves like a weekend — no one is marked absent and it's excluded from capacity.</p>
            <div className="bk-holadd">
              <input type="date" value={newHol.date} onChange={(e) => setNewHol({ ...newHol, date: e.target.value })} />
              <input placeholder="Name (e.g. Diwali)" value={newHol.name} onChange={(e) => setNewHol({ ...newHol, name: e.target.value })} />
              <button className="bk-login-btn" onClick={() => { if (newHol.date) { addHoliday(newHol.date, newHol.name); setNewHol({ date: "", name: "" }); } }}><Plus size={15} /> Add</button>
            </div>
            {(S.holidays || []).length === 0 ? <div className="bk-empty">No holidays added.</div> : (
              <table className="bk-table bk-read">
                <thead><tr><th>Date</th><th>Day</th><th>Name</th><th></th></tr></thead>
                <tbody>{(S.holidays || []).map((h) => (
                  <tr key={h.date}>
                    <td className="mono">{prettyDate(h.date)}</td>
                    <td>{DOW_LABEL[dowOf(h.date)]}</td>
                    <td><b>{h.name}</b></td>
                    <td className="bk-actcell"><button className="bk-icon-btn" onClick={() => delHoliday(h.date)}><Trash2 size={15} /></button></td>
                  </tr>
                ))}</tbody>
              </table>
            )}
          </div>
        )}

        {tab === "departments" && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>Departments</h3><span className="bk-tag">{data.departments.length}</span></div>
            <p className="bk-note bk-tip">Departments are used across the team, deliverables, capacity and analytics. Removing one won't delete people already assigned to it.</p>
            <div className="bk-deptlist">
              {data.departments.map((d) => (
                <div key={d} className="bk-deptchip"><span className="bk-dot" style={{ background: DEPT_COLORS[d] || "#7d93ad" }} />{d}<button className="bk-icon-btn" onClick={() => delDept(d)}><X size={14} /></button></div>
              ))}
            </div>
            <div className="bk-deptadd">
              <input value={newDept} placeholder="New department name" onChange={(e) => setNewDept(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { addDept(newDept.trim()); setNewDept(""); } }} />
              <button className="bk-login-btn bk-submit" onClick={() => { addDept(newDept.trim()); setNewDept(""); }}><Plus size={15} /> Add</button>
            </div>
          </div>
        )}

        {tab === "finance" && (
          <div className="bk-card bk-panel">
            <div className="bk-panel-head"><h3>Finance</h3></div>
            <div className="bk-form-grid">
              {txt("currency", "Currency symbol")}
              {num("targetMargin", "Target profit margin", "0.05", true)}
            </div>
            <ul className="bk-watch">
              <li><span>Total revenue</span><b>{fmtINR(M.totalRevenue)}</b></li>
              <li><span>Total cost</span><b>{fmtINR(M.totalExpenses)}</b></li>
              <li><span>Net profit</span><b style={{ color: M.netProfit >= 0 ? "#1f6f43" : "#c0392f" }}>{fmtINR(M.netProfit)}</b></li>
              <li><span>Margin vs target</span><b style={{ color: M.margin >= (S.targetMargin || 0) ? "#1f6f43" : "#c0392f" }}>{fmtPct(M.margin)} / {fmtPct(S.targetMargin || 0)}</b></li>
              <li><span>Overhead pool</span><b>{fmtINR(M.overheadPool)}</b></li>
            </ul>
            <p className="bk-note bk-tip">Edit revenue streams and expense lines in the <b>Finances</b> module.</p>
          </div>
        )}

        {tab === "reports" && <ReportsView data={data} M={M} />}

        {tab === "security" && (() => {
          const sec = data.security || { log: [] };
          const log = sec.log || [];
          const fails = log.filter((e) => !e.ok);
          const defPin = String(data.settings.defaultPin || "1234");
          const weak = data.employees.filter((e) => String(e.pin || "") === defPin);
          const adminWeak = String(data.settings.adminPin || "") === "admin";
          const fmtT = (t) => { const d = new Date(t); return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
          return (
            <>
              <div className="bk-card bk-panel">
                <div className="bk-panel-head"><h3>Sign-in PINs</h3></div>
                <div className="bk-form-grid">
                  {txt("adminPin", "Admin / Owner PIN", "used for the master Admin sign-in")}
                  {txt("defaultPin", "Default PIN for new users")}
                </div>
                {(weak.length > 0 || adminWeak) && (
                  <div className="bk-secwarn">
                    <AlertTriangle size={17} />
                    <div>
                      <b>Weak / default PINs in use.</b> {adminWeak && <>The admin PIN is still the default <code>admin</code> — change it in the field above. </>}{weak.length > 0 && <>{weak.length} user{weak.length === 1 ? "" : "s"} still use the default PIN ({weak.slice(0, 4).map((e) => e.name.split(" ")[0]).join(", ")}{weak.length > 4 ? "…" : ""}). </>}
                      {weak.length > 0 && <div style={{ marginTop: 8 }}><button className="bk-minibtn" onClick={() => { if (confirm(`Give ${weak.length} user(s) a fresh random PIN? You can read the new PINs under Users & Roles → Show PINs.`)) randomizeDefaultPins && randomizeDefaultPins(); }}>🔑 Set random PINs for these users</button></div>}
                    </div>
                  </div>
                )}
                <p className="bk-note bk-tip">Sign-in runs in the browser, so PINs identify who's working — they're not hardened security. Repeated wrong attempts lock sign-in for progressively longer and are logged below.</p>
              </div>

              <div className="bk-card bk-panel">
                <div className="bk-panel-head"><h3>Sign-in attempts</h3><div style={{ display: "flex", gap: 8, alignItems: "center" }}><span className="bk-tag">{fails.length} failed</span>{log.length > 0 && <button className="bk-minibtn" onClick={() => clearLoginLog && clearLoginLog()}>Clear log</button>}</div></div>
                {sec.lockUntil > Date.now() && <div className="bk-secwarn"><Lock size={16} /><div>Sign-in is currently locked after {sec.streak} consecutive failures.</div></div>}
                {log.length === 0 ? <div className="bk-empty">No sign-in attempts recorded yet.</div> : (
                  <table className="bk-table bk-read">
                    <thead><tr><th>When</th><th>Result</th><th>Mode</th><th>Identifier</th></tr></thead>
                    <tbody>{log.slice(0, 30).map((e, i) => (
                      <tr key={i}>
                        <td className="mono">{fmtT(e.t)}</td>
                        <td style={{ color: e.ok ? "#2f8f5b" : "#c0392f", fontWeight: 600 }}>{e.ok ? "Success" : "Failed"}</td>
                        <td>{e.mode === "admin" ? "Admin" : "Team member"}</td>
                        <td className="bk-notes">{e.ident || "—"}</td>
                      </tr>
                    ))}</tbody>
                  </table>
                )}
                <p className="bk-note" style={{ marginTop: 12 }}>This log lives in the shared browser store and can be cleared by anyone with admin access — it's a deterrent and audit aid, not tamper-proof. The data lives in one shared store; use <b>Reset to sample</b> in the sidebar to wipe back to demo data.</p>
              </div>
            </>
          );
        })()}

      </div>
    </div>
  </>;
}

/* ------------------------------------------------------------------ */
/*  DAILY REPORTING — admin report, admin log, employee workspace      */
/* ------------------------------------------------------------------ */




function DailyReport({ data, M, delReport }) {
  const [tab, setTab] = useState("summary");
  const [date, setDate] = useState(todayISO());
  const [fEmp, setFEmp] = useState("");
  const [fDept, setFDept] = useState("");
  const [sort, setSort] = useState({ key: "achievement", dir: -1 });
  const active = data.employees.filter((e) => isEmpActive(e));
  const doneThatDay = data.tasks.filter((t) => (!fEmp || t.assignee === fEmp) && (isMulti(t) ? (t.workedDates || []).includes(date) : (t.status === "Done" && (t.doneAt ? t.doneAt === date : t.due === date))));
  const ev = evalTasks(data, date, data.settings);
  const dayReports = (data.reports || []).filter((r) => r.date === date);
  const reportedSet = new Set(dayReports.map((r) => r.employee));
  const pending = active.filter((e) => !reportedSet.has(e.name));
  const carryTotal = ev.reduce((s, r) => s + r.carry, 0);
  const doneTotal = ev.reduce((s, r) => s + r.done, 0);
  const targetTotal = ev.reduce((s, r) => s + r.target, 0);
  const sumRows = applySort(ev.filter((r) => (!fDept || r.dept === fDept) && (!fEmp || r.name === fEmp)), sort);
  const achColor = (p) => (p >= 100 ? "#2f8f5b" : p >= 60 ? "#d98c1f" : "#c0392f");

  return <>
    <p className="bk-note bk-tip">The worklog is built automatically from tasks marked <b>Done</b> — there's no separate entry to type. Employees submit a <b>Daily Report</b> from their done tasks; everything they submit shows up here.</p>
    <HelpPanel items={[
      { term: "Day summary", formula: "target vs done", desc: "Each person's tasks done against their daily target for the selected day, with achievement %." },
      { term: "Worklog", formula: "auto from Done", desc: "The day's completed tasks, assembled automatically from task statuses — nothing to type." },
      { term: "Submitted reports", formula: "employee confirms", desc: "The end-of-day report each person submits from their done tasks, with any note they add." },
      { term: "Awaiting", formula: "not yet submitted", desc: "Active people who haven't submitted a report for the selected day." },
      { term: "Carry-forward", formula: "overdue & open", desc: "Unfinished tasks past their due date, counted separately from the day's score." },
    ]} />
    <div className="bk-alloc-bar">
      <div className="bk-periodnav">
        <button onClick={() => setDate((d) => addDays(d, -1))}>‹</button>
        <span className="bk-periodlabel">{dowShort(date)}, {prettyDate(date)}</span>
        <button onClick={() => setDate((d) => addDays(d, 1))}>›</button>
        <button className="bk-todaybtn" onClick={() => setDate(todayISO())}>Today</button>
      </div>
      <label className="bk-field bk-field-inline"><span>Date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value || todayISO())} /></label>
    </div>

    <div className="bk-metricrow">
      <div className="bk-metric"><div className="bk-metric-v">{doneTotal}/{targetTotal}</div><div className="bk-metric-l">Tasks Done</div></div>
      <div className="bk-metric"><div className="bk-metric-v" style={{ color: achColor(targetTotal ? Math.round((doneTotal / targetTotal) * 100) : 0) }}>{fmtPct(targetTotal ? doneTotal / targetTotal : 0)}</div><div className="bk-metric-l">Achievement</div></div>
      <div className="bk-metric"><div className="bk-metric-v">{dayReports.length}/{active.length}</div><div className="bk-metric-l">Reports In</div></div>
      <div className="bk-metric"><div className="bk-metric-v" style={{ color: carryTotal ? "#c0392f" : "#2f8f5b" }}>{carryTotal}</div><div className="bk-metric-l">Carry-Forward</div></div>
      <div className="bk-metric"><div className="bk-metric-v" style={{ color: pending.length ? "#9a6510" : "#1f6f43" }}>{pending.length}</div><div className="bk-metric-l">Awaiting</div></div>
    </div>

    <div className="bk-segwrap bk-modetabs">
      <button className={"bk-segbtn" + (tab === "summary" ? " on" : "")} onClick={() => setTab("summary")}><Gauge size={14} /> Day summary</button>
      <button className={"bk-segbtn" + (tab === "worklog" ? " on" : "")} onClick={() => setTab("worklog")}><CalendarCheck size={14} /> Worklog</button>
      <button className={"bk-segbtn" + (tab === "reports" ? " on" : "")} onClick={() => setTab("reports")}><ClipboardCheck size={14} /> Submitted reports</button>
    </div>

    {tab === "summary" && (
      <div className="bk-card bk-tablewrap">
        <div className="bk-panel-head"><h3>Team day — {prettyDate(date)}</h3>
          <Filters>
            <select value={fEmp} onChange={(e) => setFEmp(e.target.value)}><option value="">All employees</option>{active.filter((e) => !fDept || e.dept === fDept).map((e) => <option key={e.name}>{e.name}</option>)}</select>
            <select value={fDept} onChange={(e) => setFDept(e.target.value)}><option value="">All departments</option>{data.departments.map((d) => <option key={d}>{d}</option>)}</select>
            {(fDept || fEmp) && <button className="bk-clearbtn" onClick={() => { setFDept(""); setFEmp(""); }}><X size={13} /> Clear</button>}
          </Filters>
        </div>
        <table className="bk-table bk-read">
          <thead><tr>
            <SortTh label="Employee" k="name" sort={sort} setSort={setSort} />
            <SortTh label="Dept" k="dept" sort={sort} setSort={setSort} />
            <SortTh label="Target" k="target" sort={sort} setSort={setSort} align="r" />
            <SortTh label="Done" k="done" sort={sort} setSort={setSort} align="r" />
            <SortTh label="Achievement" k="achievement" sort={sort} setSort={setSort} />
            <SortTh label="Extra" k="extra" sort={sort} setSort={setSort} align="r" />
            <SortTh label="Carry" k="carry" sort={sort} setSort={setSort} align="r" />
            <th>Report</th>
          </tr></thead>
          <tbody>{sumRows.map((r) => (
            <tr key={r.name}>
              <td><b>{r.name}</b></td>
              <td><span className="bk-dept" style={{ color: DEPT_COLORS[r.dept] }}>{r.dept}</span></td>
              <td className="r mono">{r.target}</td>
              <td className="r mono"><b>{r.done}</b></td>
              <td><div className="bk-util"><Bar value={r.achievement} max={1} color={achColor(r.achievement * 100)} /><span className="mono">{fmtPct(r.achievement)}</span></div></td>
              <td className="r mono" style={{ color: r.extra ? "#1f6f43" : "#6b829c" }}>{r.extra ? "+" + r.extra : 0}</td>
              <td className="r mono" style={{ color: r.carry ? "#c0392f" : "#6b829c" }}>{r.carry || 0}</td>
              <td>{reportedSet.has(r.name)
                ? <span className="bk-estat" style={{ background: "#2f8f5b22", color: "#1f6f43" }}><CheckCircle2 size={12} /> Submitted</span>
                : <span className="bk-estat" style={{ background: "#d98c1f22", color: "#9a6510" }}><Clock3 size={12} /> Awaiting</span>}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    )}

    {tab === "worklog" && (
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Completed on {prettyDate(date)}</h3><span className="bk-tag">{doneThatDay.length} tasks</span></div>
        <Filters>
          <select value={fEmp} onChange={(e) => setFEmp(e.target.value)}><option value="">All employees</option>{active.map((e) => <option key={e.name}>{e.name}</option>)}</select>
          {fEmp && <button className="bk-clearbtn" onClick={() => setFEmp("")}><X size={13} /> Clear</button>}
        </Filters>
        {doneThatDay.length === 0 ? <div className="bk-empty">No tasks completed on this day.</div> : (
          <div className="bk-donelist">
            {doneThatDay.map((t) => (
              <div key={t.id} className="bk-donecard">
                <span className="bk-donecard-ic"><CheckCircle2 size={17} /></span>
                <div className="bk-donecard-main">
                  <div className="bk-donecard-title"><b>{taskLabel(t)}</b>{isMulti(t) && <span className="bk-typetag">Multi-day</span>}</div>
                  <div className="bk-donecard-meta"><span className="bk-dc-emp">{t.assignee}</span>{t.client && <span>· {t.client}</span>}<span>· <em style={{ color: TASK_PRIORITY_COLOR[t.priority] }}>{t.priority}</em></span><span>· qty {t.quantity}</span></div>
                </div>
                {t.link ? <a className="bk-donecard-link" href={t.link} target="_blank" rel="noreferrer" title={t.link}><Link2 size={14} /> Output</a> : <span className="bk-donecard-nolink">no link</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    )}

    {tab === "reports" && <>
      <div className="bk-card bk-tablewrap">
        <div className="bk-panel-head"><h3>Submitted reports — {prettyDate(date)}</h3><span className="bk-tag ok">{dayReports.length}</span></div>
        {dayReports.length === 0 ? <div className="bk-empty">No reports submitted for this day yet.</div> : (
          <table className="bk-table bk-read">
            <thead><tr><th>Employee</th><th className="r">Done/Target</th><th className="r">Extra</th><th className="r">Carry</th><th className="r">Items</th><th>Note</th><th>Submitted</th><th></th></tr></thead>
            <tbody>{dayReports.map((r) => (
              <tr key={r.id}><td><b>{r.employee}</b></td><td className="r mono">{r.done}/{r.target}</td><td className="r mono">{r.extra || 0}</td><td className="r mono">{r.carry || 0}</td>
                <td className="r mono">{(r.taskIds || []).length}</td><td className="bk-notes">{r.note || "—"}</td><td className="mono bk-notes">{fmtStamp(r.submittedAt)}</td>
                <td className="bk-actcell"><button className="bk-icon-btn" onClick={() => delReport(r.id)}><Trash2 size={15} /></button></td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>Awaiting report</h3><span className={"bk-tag " + (pending.length ? "warn" : "ok")}>{pending.length}</span></div>
        {pending.length === 0 ? <div className="bk-empty">Everyone has reported. 🎉</div> :
          <div className="bk-people">{pending.map((e) => (<div key={e.name} className="bk-person pend"><Clock3 size={15} /> {e.name}<em>{e.dept}</em></div>))}</div>}
      </div>
    </>}
  </>;
}


/* ------------------------------------------------------------------ */
/*  EMPLOYEE WORKSPACE                                                 */
/* ------------------------------------------------------------------ */
function MyDay({ data, M, user, updateTask, completeTask, toggleWorkday, cloneTask, onTransfer, delTask, requestTaskEdit, clientNames, delNames, locked }) {
  const S = data.settings;
  const [date, setDate] = useState(todayISO());
  const [viewMode, setViewMode] = useState("list");
  const [calMonth, setCalMonth] = useState(ymOf(todayISO()));
  const [bucket, setBucket] = useState("open");
  const [editTask, setEditTask] = useState(null);
  const me = data.employees.find((e) => e.name === user.name);
  const ev = evalTaskDay(data, user.name, date, S, me);
  const firstName = user.name.split(" ")[0];
  const _today = todayISO();
  const mine = data.tasks.filter((t) => t.assignee === user.name);
  const activeMultiOn = (t, dd) => isMulti(t) && t.status !== "Done" && t.status !== "Blocked" && (!t.createdAt || t.createdAt <= dd) && (!t.due || dd <= t.due);
  const dayList = mine.filter((t) => {
    if (bucket === "due" && !(isMulti(t) ? activeMultiOn(t, date) : t.due === date)) return false;
    if (bucket === "carry" && !(isMulti(t) ? (t.due && date > t.due && t.status !== "Done" && t.status !== "Blocked") : (t.due && t.due < date && t.status !== "Done" && t.status !== "Blocked"))) return false;
    if (bucket === "open" && !(t.status === "Open" || t.status === "In Progress")) return false;
    if (bucket === "done" && !(isMulti(t) ? (t.workedDates || []).includes(date) : (t.status === "Done" && t.doneAt === date))) return false;
    return true;
  }).sort((a, b) => (String(a.due) < String(b.due) ? -1 : String(a.due) > String(b.due) ? 1 : 0));
  const achTint = (ach) => (ach == null ? "" : ach >= (S.greenT || 0.8) ? "good" : ach >= 0.5 ? "mid" : "warn");
  const dayMetrics = (day) => {
    let due = 0, done = 0; const items = [];
    mine.forEach((t) => {
      if (taskRejected(t)) return;
      if (isMulti(t)) { if ((t.workedDates || []).includes(day)) { done++; items.push({ t, done: true, multi: true }); } }
      else if (t.due === day) { const dn = t.status === "Done" && t.doneAt === day; due++; if (dn) done++; items.push({ t, done: dn, multi: false }); }
      else if (t.status === "Done" && t.doneAt === day) { done++; }
    });
    const target = isWorkingDay(day, S) ? (me ? targetOfEmp(me, S) : 0) : 0;
    const ach = target > 0 ? Math.min(done / target, 1) : (done > 0 ? 1 : null);
    return { due, done, target, ach, items };
  };
  const _wd = dowOf(date);
  const weekStart = addDays(date, _wd === 0 ? -6 : 1 - _wd);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const [calY, calM] = calMonth.split("-").map(Number);
  const daysInCal = new Date(calY, calM, 0).getDate();
  const firstDow = dowOf(calMonth + "-01");
  const lead = firstDow === 0 ? 6 : firstDow - 1;
  const calCells = [...Array(lead).fill(null), ...Array.from({ length: daysInCal }, (_, i) => `${calMonth}-${pad2(i + 1)}`)];
  const MON_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const shiftYm = (ym, delta) => { let [y, m] = ym.split("-").map(Number); m += delta; while (m < 1) { m += 12; y--; } while (m > 12) { m -= 12; y++; } return `${y}-${pad2(m)}`; };
  return <>
    <div className="bk-hello">
      <div><div className="bk-hello-hi">Hi {firstName} 👋</div><div className="bk-hello-sub">Your tasks for the day. Update status as you go — marking a task <b>Done</b> (or a multi-day task done for the day) feeds your daily report and performance automatically.</div></div>
      <div className={"bk-hello-badge " + (ev.met ? "done" : "todo")}>{ev.met ? <><CheckCircle2 size={16} /> Target met</> : <><Clock3 size={16} /> {ev.done}/{ev.target} done</>}</div>
    </div>

    {locked && <div className="bk-lockbar"><Lock size={15} /> You've checked out for today — your tasks are read-only. Use the <b>Re-check-in</b> button to make changes again.</div>}

    <div className="bk-taskbar">
      <div className="bk-segwrap bk-viewtog">
        <button className={"bk-segbtn" + (viewMode === "list" ? " on" : "")} onClick={() => setViewMode("list")}><ListChecks size={15} /> List</button>
        <button className={"bk-segbtn" + (viewMode === "calendar" ? " on" : "")} onClick={() => setViewMode("calendar")}><CalendarDays size={15} /> Calendar</button>
      </div>
      <div className="bk-taskbar-nav">
        {viewMode === "list" ? <>
          <div className="bk-daterange">
            <button onClick={() => setDate((d) => addDays(d, -1))} aria-label="Previous day"><ChevronRight size={16} style={{ transform: "rotate(180deg)" }} /></button>
            <label className="bk-daterange-lab bk-daterange-pick" title="Pick a date"><CalendarDays size={14} />{date === _today ? "Today" : dowShort(date)} · {prettyDate(date)}<input type="date" value={date} onChange={(e) => setDate(e.target.value || todayISO())} /></label>
            <button onClick={() => setDate((d) => addDays(d, 1))} aria-label="Next day"><ChevronRight size={16} /></button>
          </div>
          {date !== _today && <button className="bk-todaypill" onClick={() => setDate(todayISO())}>Today</button>}
        </> : <>
          <div className="bk-daterange">
            <button onClick={() => setCalMonth((m) => shiftYm(m, -1))} aria-label="Previous month"><ChevronRight size={16} style={{ transform: "rotate(180deg)" }} /></button>
            <span className="bk-daterange-lab">{MON_FULL[calM - 1]} {calY}</span>
            <button onClick={() => setCalMonth((m) => shiftYm(m, 1))} aria-label="Next month"><ChevronRight size={16} /></button>
          </div>
          {calMonth !== ymOf(_today) && <button className="bk-todaypill" onClick={() => setCalMonth(ymOf(_today))}>This month</button>}
        </>}
      </div>
    </div>

    {viewMode === "list" && <>
      <div className="bk-weekstrip">
        <button className="bk-weeknav" onClick={() => setDate((d) => addDays(d, -7))} title="Previous week">‹</button>
        <div className="bk-weekdays">
          {weekDays.map((d) => {
            const m = dayMetrics(d); const isSel = d === date; const isTod = d === _today; const off = !isWorkingDay(d, S);
            return (
              <button key={d} className={"bk-weekpill" + (isSel ? " sel" : "") + (off ? " off" : "")} onClick={() => setDate(d)}>
                <span className="bk-weekdow">{dowShort(d).slice(0, 1)}</span>
                <span className={"bk-weeknum" + (isTod ? " today" : "")}>{+d.slice(8)}</span>
                <span className="bk-weekhint">{m.due > 0 && <i className={"bk-weekdot " + (achTint(m.ach) || "todo")} />}{m.due > 0 ? <small>{m.done}/{m.due}</small> : <small className="bk-weekempty">·</small>}</span>
              </button>
            );
          })}
        </div>
        <button className="bk-weeknav" onClick={() => setDate((d) => addDays(d, 7))} title="Next week">›</button>
      </div>

      <div className="bk-metricrow">
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: "#1f6feb" }}>{ev.target}</div><div className="bk-metric-l">Target</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: ev.noWork ? "#6b829c" : (ev.met ? "#2f8f5b" : "#d98c1f") }}>{ev.noWork ? "—" : `${ev.done}/${ev.target}`}</div><div className="bk-metric-l">Done</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: ev.noWork ? "#6b829c" : (ev.achievement >= 0.8 ? "#2f8f5b" : "#d98c1f") }}>{ev.noWork ? "N/A" : fmtPct(ev.achievement)}</div><div className="bk-metric-l">Achievement</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: ev.carry ? "#c0392f" : "#2f8f5b" }}>{ev.carry}</div><div className="bk-metric-l">Carry-forward</div></div>
        <div className="bk-metric"><div className="bk-metric-v" style={{ color: "#e8b923" }}>{ev.extra}</div><div className="bk-metric-l">Extra</div></div>
      </div>

      <div className="bk-card bk-tablewrap">
        <div className="bk-panel-head"><h3>Tasks for {prettyDate(date)}</h3><span className="bk-shownpill"><b>{dayList.length}</b> {dayList.length === 1 ? "task" : "tasks"}</span></div>
        <div className="bk-segwrap bk-bucket">
          {[["open", "All open"], ["due", "Due this day"], ["carry", "Carry-forward"], ["done", "Done this day"], ["all", "Everything"]].map(([k, l]) => (
            <button key={k} className={"bk-segbtn" + (bucket === k ? " on" : "")} onClick={() => setBucket(k)}>{l}</button>
          ))}
        </div>
        {dayList.length === 0 ? <div className="bk-empty">Nothing in this view.</div> : (
          <div className="bk-tlist">
            {dayList.map((t) => <EmpTaskCard key={t.id} t={t} today={date} updateTask={updateTask} completeTask={completeTask} toggleWorkday={toggleWorkday} cloneTask={cloneTask} onTransfer={onTransfer} delTask={delTask} onRequestEdit={setEditTask} deliverables={data.deliverables} selfName={user.name} locked={locked} />)}
          </div>
        )}
      </div>
    </>}

    {viewMode === "calendar" && (
      <div className="bk-card bk-calwrap">
        <div className="bk-callegend">
          <span>Each day shows what's <b>due</b> with a tint for <b>target met</b>.</span>
          <span className="bk-callegk"><i className="bk-weekdot good" /> on track</span>
          <span className="bk-callegk"><i className="bk-weekdot mid" /> partial</span>
          <span className="bk-callegk"><i className="bk-weekdot warn" /> behind</span>
          <span className="bk-callegk"><i className="bk-chipdot over" /> overdue</span>
        </div>
        <div className="bk-calgrid bk-calhead">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="bk-caldow">{d}</div>)}</div>
        <div className="bk-calgrid">
          {calCells.map((day, idx) => {
            if (!day) return <div key={"b" + idx} className="bk-calcell empty" />;
            const m = dayMetrics(day);
            const off = !isWorkingDay(day, S); const hol = isHolidayDay(day, S);
            const isTod = day === _today;
            const shown = m.items.slice(0, 3); const more = m.items.length - shown.length;
            return (
              <button key={day} className={"bk-calcell " + (achTint(m.ach) || (off ? "rest" : "none")) + (isTod ? " today" : "")} onClick={() => { setDate(day); setViewMode("list"); }}>
                <div className="bk-calcell-top"><span className="bk-caldate">{+day.slice(8)}</span>{off ? <span className="bk-calrest">{hol ? "Holiday" : "Off"}</span> : (m.due > 0 || m.done > 0) ? <span className="bk-calcount">{m.done}/{m.due || m.done}</span> : null}</div>
                <div className="bk-calchips">
                  {shown.map((it, i) => { const over = !it.multi && !it.done && it.t.due < _today; const cls = it.done ? "done" : over ? "over" : "todo"; return <span key={i} className={"bk-calchip " + cls} title={`${it.t.deliverable}${it.t.client ? " · " + it.t.client : ""}${it.multi ? " (multi-day)" : ""}`}><i className={"bk-chipdot " + cls} />{it.t.deliverable}</span>; })}
                  {more > 0 && <span className="bk-calmore">+{more} more</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    )}
    {editTask && <EditRequestModal task={editTask} clientNames={clientNames} delNames={delNames} onClose={() => setEditTask(null)} onSubmit={(fields) => { requestTaskEdit(editTask.id, fields); setEditTask(null); }} />}
  </>;
}

function MyWork({ data, M, user }) {
  const perf = M.perfRows.find((r) => r.name === user.name);
  const tk = M.taskRows.find((r) => r.name === user.name);
  const me = data.employees.find((e) => e.name === user.name);
  const week = lastNDates(7).map((dt) => { const ev = evalTaskDay(data, user.name, dt, data.settings, me); return { day: dowShort(dt), pct: Math.round(ev.achievement * 100), noWork: ev.noWork }; });
  const myDone = data.tasks.filter((t) => t.assignee === user.name && t.status === "Done").sort((a, b) => ((a.doneAt || a.due) < (b.doneAt || b.due) ? 1 : -1)).slice(0, 10);
  const achColor = (p) => (p >= 90 ? "#2f8f5b" : p >= 60 ? "#d98c1f" : "#c0392f");
  return <>
    <p className="bk-note bk-tip">{perf ? <>Your performance is measured purely on tasks — <b>achievement</b> = tasks done ÷ monthly capacity (daily target × {M.wd} working days). No manual scoring.</> : <>Your role isn't included in team performance scoring, so these metrics aren't tracked for you.</>}</p>
    <div className="bk-grid-stats bk-stats3">
      <StatCard label="Today" value={tk ? (tk.noWork ? "—" : `${tk.done}/${tk.target}`) : "—"} sub={tk ? (tk.noWork ? "no tasks assigned" : fmtPct(tk.achievement) + " achieved") : ""} accent={tk && tk.noWork ? "#6b829c" : (tk && tk.met ? "#2f8f5b" : "#d98c1f")} />
      <StatCard label="Achievement (mo)" value={perf ? fmtPct(perf.achievement) : "—"} sub="vs capacity" accent={perf && perf.achievement >= 0.8 ? "#1f6f43" : "#9a6510"} />
      <StatCard label="On-Time" value={perf ? fmtPct(perf.onTime) : "—"} accent="#1f6feb" />
      <StatCard label="Done / Assigned" value={perf ? `${perf.done}/${perf.assigned}` : "—"} />
      <StatCard label="Carry-Forward" value={perf ? perf.carry : 0} accent={perf && perf.carry ? "#c0392f" : "#2f8f5b"} />
      <StatCard label="Extra" value={perf ? perf.extra : 0} accent="#e8b923" />
    </div>
    {card("My 7-day achievement", <span className="bk-tag">vs target</span>,
      <ResponsiveContainer width="100%" height={210}>
        <BarChart data={week} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6b829c" }} />
          <YAxis domain={[0, 100]} tickFormatter={(v) => v + "%"} tick={{ fontSize: 11, fill: "#6b829c" }} width={38} />
          <Tooltip {...TIP} formatter={(v) => v + "%"} />
          <RBar dataKey="pct" radius={[5, 5, 0, 0]}>{week.map((d, i) => <Cell key={i} fill={d.noWork ? "#dfe6ee" : achColor(d.pct)} />)}</RBar>
        </BarChart>
      </ResponsiveContainer>
    )}
    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>Recently completed</h3><span className="bk-tag">{myDone.length}</span></div>
      {myDone.length === 0 ? <div className="bk-empty">No completed tasks yet.</div> : (
        <table className="bk-table bk-read bk-compact"><thead><tr><th>Done</th><th>Deliverable</th><th>Client</th><th className="r">Qty</th></tr></thead>
          <tbody>{myDone.map((t) => <tr key={t.id}><td className="mono">{prettyDate(t.doneAt || t.due)}</td><td>{taskLabel(t)}</td><td>{t.client || "—"}</td><td className="r mono">{t.quantity}</td></tr>)}</tbody></table>
      )}
    </div>
  </>;
}

function dayGateMode(rec, S, user, today) {
  const working = isWorkingDay(today, S);
  const ci = rec && rec.inTime, co = rec && rec.outTime;
  const inOT = rec && rec.otIn && !rec.otOut;
  if (inOT) return null;
  if (!ci) return working ? { mode: "checkin", blocking: true } : { mode: "overtime", blocking: true };
  if (!co) return null;
  const reck = rec && rec.recheckin;
  if (reck && reck.status === "pending") return { mode: "recheckin-sent", blocking: false };
  if (working && (istDate().getHours() * 60 + istDate().getMinutes()) < minsOf(S.logoutTime || "19:00")) return { mode: "recheckin", blocking: false };
  return null;
}

function DayGate({ mode, user, today, settings, checkIn, overtimeCheckIn, requestRecheckin, holiday, holidayLabel, hideGreeting }) {
  const hr = istDate().getHours();
  const greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  const first = user.name.split(" ")[0];
  const CFG = {
    checkin: { h: "Check in to start your day", p: "Your tasks, daily report and performance unlock the moment you check in — keeping attendance accurate so nothing begins uncounted.", b: "Check in now", Icon: CalendarCheck, on: () => checkIn(user.name, today), note: "Checking in late is still allowed — it's just recorded." },
    overtime: { h: (holiday ? "Holiday" : "Day off") + " — working anyway?", p: "It's a non-working day" + (holiday && holidayLabel ? ` (${holidayLabel})` : "") + ". Check in as overtime and whatever you finish today is recorded and sent for approval — so off-day work never goes uncounted.", b: "Overtime check-in", Icon: Clock, on: () => overtimeCheckIn(user.name, today), note: "Overtime work goes for approval before it counts." },
    recheckin: { h: "Back to work?", p: "You checked out before office hours ended. Request a re-check-in — once a senior approves, your day reopens and everything unlocks again.", b: "Request re-check-in", Icon: CalendarCheck, on: () => requestRecheckin(user.name, today), note: "Returning during office hours needs a senior's approval." },
    "recheckin-sent": { h: "Re-check-in requested", p: "Waiting for a senior to approve your return. Your day stays read-only until then.", b: "Awaiting approval", Icon: Clock, on: null, note: "You'll be back in as soon as it's approved." },
  };
  const c = CFG[mode] || CFG.checkin;
  return (
    <div className="bk-card bk-panel bk-gate bk-gate-rich">
      <div className="bk-gate-hero"><div className="bk-gate-badge"><c.Icon size={32} /></div></div>
      <div className="bk-gate-body">
        {!hideGreeting && <div className="bk-gate-greet">{greet}, {first}</div>}
        <h3>{c.h}</h3>
        <p>{c.p}</p>
        <div className="bk-gate-meta">
          <span className="bk-gate-chip"><CalendarClock size={14} /> {dowShort(today)}, {prettyDate(today)}</span>
          <span className="bk-gate-chip"><Clock size={14} /> {mode === "overtime" ? "Non-working day" : "Login " + fmt12(settings.loginTime)}</span>
        </div>
        <div className="bk-gate-acts">
          <button className="bk-gate-cta" onClick={() => c.on && c.on()} disabled={!c.on}><c.Icon size={18} /> {c.b}</button>
        </div>
        <p className="bk-gate-note">{c.note}</p>
      </div>
    </div>
  );
}

function OvertimeGate({ overtimeCheckIn, user, today, go, settings, holiday, holidayLabel }) {
  return (
    <div className="bk-card bk-panel bk-gate">
      <div className="bk-gate-icon"><Clock size={26} /></div>
      <h3>{holiday ? "Holiday" : "Weekend"} — check in as overtime to work</h3>
      <p>It's a non-working day{holiday && holidayLabel ? ` (${holidayLabel})` : ""}, so tasks are locked. If you're working anyway, check in as overtime first — then anything you finish today is recorded and sent for approval, so weekend work never goes uncounted.</p>
      <div className="bk-gate-acts">
        <button className="bk-login-btn" style={{ width: "auto", padding: "12px 24px" }} onClick={() => overtimeCheckIn(user.name, today)}><Clock size={16} /> Overtime check-in</button>
        <button className="bk-minibtn" onClick={() => go("myhome")}>Go to my overview</button>
      </div>
      <p className="bk-gate-note">Your overtime work goes for approval before it counts in reports.</p>
    </div>
  );
}

const WORK_QUOTES = [
  "Small steps repeated daily outrun giant leaps that never come.",
  "Done today is worth more than perfect someday.",
  "Your focus decides your finish.",
  "Progress is built one finished task at a time.",
  "Discipline is choosing what you want most over what you want now.",
  "Start before you feel ready — momentum does the rest.",
  "A clear plan turns a busy day into a productive one.",
  "Tackle the hard thing first; the rest of the day feels lighter.",
  "Consistency is the quiet engine behind every big result.",
  "You don't have to be fast, only unwilling to stop.",
  "Great work is ordinary effort, repeated with care.",
  "Show up for the small wins — they add up loudly.",
  "Energy follows action: begin, and the will arrives.",
  "Today's effort is tomorrow's advantage.",
  "Finish strong — the last 10% is where quality lives.",
  "Be proud of the work that only you can see.",
];
const LIFE_QUOTES = [
  "Rest isn't a reward for work — it's part of doing it well.",
  "Give your hobby an hour today; your mind will thank you tomorrow.",
  "The best weekends are made, not found.",
  "Time spent enjoying yourself is never time wasted.",
  "Pick up the thing that makes you lose track of time.",
  "A walk, a book, a friend — small joys, big refills.",
  "Your hobbies are where you remember who you are.",
  "Slow mornings are a quiet kind of luxury.",
  "Make space this weekend for something with no deadline.",
  "Play is the rest your creativity has been waiting for.",
  "Do something today that future-you will smile about.",
  "Recharge fully — next week's you is counting on it.",
];
function QuoteBox({ settings, name, variant }) {
  const today = todayISO();
  const off = isWeekendCfg(today, settings) || isHolidayDay(today, settings);
  const pool = off ? LIFE_QUOTES : WORK_QUOTES;
  const seed = today + "|" + (name || "");
  let h = 0; for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const quote = pool[h % pool.length];
  if (variant === "hero") return <div className={"bk-quote-hero" + (off ? " off" : "")}>{quote}</div>;
  return (
    <div className="bk-quote">
      <Sparkles size={15} className="bk-quote-ic" />
      <span className="bk-quote-text">{quote}</span>
      <span className="bk-quote-tag">{off ? "Weekend note" : "Today's spark"}</span>
    </div>
  );
}

function MyHome({ data, M, user, go, checkIn, checkOut, overtimeCheckIn, overtimeCheckOut, requestRecheckin, reportDone }) {
  const today = todayISO();
  const S = data.settings;
  const meRec = (M.attMap[user.name] && M.attMap[user.name][today]) || null;
  const working = isWorkingDay(today, S);
  const checkedIn = meRec && meRec.inTime;
  const checkedOut = meRec && meRec.outTime;
  const lateIn = isLate(meRec, S);
  const cap = M.capRows.find((r) => r.name === user.name);
  const perf = M.perfRows.find((r) => r.name === user.name);
  const tk = M.taskRows.find((r) => r.name === user.name);
  const myTasks = data.tasks.filter((t) => t.assignee === user.name);
  const myOpen = myTasks.filter((t) => t.status === "Open" || t.status === "In Progress").sort((a, b) => (a.due < b.due ? -1 : 1));
  const week = lastNDates(7).map((dt) => ({ day: dowShort(dt), done: myTasks.filter((t) => t.due === dt && t.status === "Done").length }));
  const statusBreak = TASK_STATUS.map((s) => ({ name: s, value: myTasks.filter((t) => t.status === s).length })).filter((x) => x.value > 0);
  const reportsCount = (data.reports || []).filter((r) => r.employee === user.name).length;
  const firstName = user.name.split(" ")[0];
  const hr = istDate().getHours();
  const greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  const holiday = isHolidayDay(today, S);
  const nowMin = hr * 60 + istDate().getMinutes();
  const logoutMin = minsOf(S.logoutTime || "19:00");
  const afterHours = working && nowMin >= logoutMin;
  const inOT = meRec && meRec.otIn && !meRec.otOut;
  const reck = meRec && meRec.recheckin;
  const earlyOut = working && checkedOut && minsOf(meRec.outTime) < minsOf(S.logoutTime || "19:00");
  const gm = dayGateMode(meRec, S, user, today);

  if (gm) return <>
    <div className="bk-hello">
      <div className="bk-hello-main">
        <div className="bk-hello-hi">{greet}, {firstName}</div>
        <QuoteBox settings={S} name={user.name} variant="hero" />
        <div className="bk-hello-sub">{prettyDate(today)} · {dowShort(today)}{gm.mode === "checkin" ? " — check in below to begin your day." : gm.mode === "overtime" ? " — it's a day off." : ""}</div>
      </div>
    </div>
    <DayGate mode={gm.mode} user={user} today={today} settings={S} checkIn={checkIn} overtimeCheckIn={overtimeCheckIn} requestRecheckin={requestRecheckin} holiday={holiday} holidayLabel={holidayName(today, S)} hideGreeting />
  </>;

  return <>
    <div className="bk-hello">
      <div className="bk-hello-main">
        <div className="bk-hello-hi">{greet}, {firstName}</div>
        <QuoteBox settings={S} name={user.name} variant="hero" />
        <div className="bk-hello-sub">{prettyDate(today)} · {dowShort(today)} — here's your day at a glance.</div>
      </div>
      <div className="bk-quick">
        <button onClick={() => go("mytasks")}><ListChecks size={15} /> Today's tasks{tk ? ` (${tk.done}/${tk.target})` : ""}</button>
        <button onClick={() => go("myday")}><Send size={15} /> My day</button>
        <button onClick={() => go("myreport")}><ClipboardCheck size={15} /> Daily report</button>
        <button onClick={() => go("mywork")}><Gauge size={15} /> My performance</button>
      </div>
    </div>

    {(() => {
      const miss = (data.attendance || []).filter((r) => r.employee === user.name && isMissingOut(r, today) && ymOf(r.date) === M.ym).sort((a, b) => (a.date < b.date ? -1 : 1));
      if (!miss.length) return null;
      return (
        <div className="bk-missbanner">
          <AlertTriangle size={18} />
          <span>You forgot to check out on <b>{miss.map((r) => prettyDate(r.date)).join(", ")}</b>. Add your check-out time so your hours are complete.</span>
          <button onClick={() => go("myattendance")}>Fix now</button>
        </div>
      );
    })()}

    {working && !afterHours && (
      <div className="bk-card bk-panel bk-checkin bk-checkin-home">
        <div className="bk-checkin-main">
          <div className="bk-checkin-state">
            {!checkedIn && <><div className="bk-checkin-big">Ready to start your day?</div><div className="bk-checkin-sub">Check in to log your time — login time is {fmt12(S.loginTime)}.</div></>}
            {checkedIn && !checkedOut && <><div className="bk-checkin-big">Logged in <LiveTimer from={meRec.inStamp} since={meRec.inTime} className="bk-livebig" /> {lateIn && <span className="bk-late">late</span>}</div><div className="bk-checkin-sub">{reportDone ? "Daily report submitted — you can check out when you're done." : "Submit your daily report before you can check out."}</div></>}
            {checkedIn && checkedOut && <><div className="bk-checkin-big">Done for today · {meRec.hours} h</div><div className="bk-checkin-sub">In {fmt12(meRec.inTime)} · Out {fmt12(meRec.outTime)} {lateIn ? "· checked in late" : "· on time"}{earlyOut ? (reck && reck.status === "pending" ? " · re-check-in awaiting approval" : " · left before office hours end") : ""}</div></>}
          </div>
          {!checkedIn && <button className="bk-login-btn bk-bigcheck" onClick={() => checkIn(user.name, today)}><CalendarCheck size={17} /> Check in</button>}
          {checkedIn && !checkedOut && (reportDone
            ? <button className="bk-login-btn bk-bigcheck out" onClick={() => checkOut(user.name, today)}><Clock size={17} /> Check out</button>
            : <button className="bk-login-btn bk-bigcheck locked" onClick={() => go("myreport")}><Lock size={16} /> Submit report to check out</button>)}
          {checkedIn && checkedOut && (earlyOut && requestRecheckin
            ? (reck && reck.status === "pending"
              ? <div className="bk-checkin-tick wait"><Clock size={26} /></div>
              : <button className="bk-login-btn bk-bigcheck" onClick={() => requestRecheckin(user.name, today)}><CalendarCheck size={16} /> Request re-check-in</button>)
            : (checkedIn && checkedOut && <div className="bk-checkin-tick"><CheckCircle2 size={28} /></div>))}
        </div>
      </div>
    )}

    {(() => {
      const showOT = inOT || !working || afterHours;
      if (!showOT) return null;
      const canCheckout = working && checkedIn && !checkedOut && !inOT;
      return (
        <div className="bk-card bk-panel bk-checkin bk-checkin-home bk-otcard">
          <div className="bk-checkin-main">
            <div className="bk-checkin-state">
              {inOT
                ? <><div className="bk-checkin-big">In overtime <LiveTimer from={meRec.otInStamp} since={meRec.otIn} className="bk-livebig" /></div><div className="bk-checkin-sub">Tasks you finish now count for <b>today</b> and go for approval.</div></>
                : <><div className="bk-checkin-big">{working ? "Office hours are over" : holiday ? "Working on a holiday?" : "Working this weekend?"}</div><div className="bk-checkin-sub">{working ? `The day ended at ${fmt12(S.logoutTime)}. ` : "It's a day off. "}Check in as overtime so the tasks you finish today get counted (with approval).</div></>}
            </div>
            <div className="bk-otactions">
              {inOT
                ? <button className="bk-login-btn bk-bigcheck out" onClick={() => overtimeCheckOut(user.name, today)}><Clock size={16} /> End overtime</button>
                : <button className="bk-login-btn bk-bigcheck" onClick={() => overtimeCheckIn(user.name, today)}><Clock size={17} /> Overtime check-in</button>}
              {canCheckout && (reportDone
                ? <button className="bk-minibtn bk-otsecondary" onClick={() => checkOut(user.name, today)}>Just check out</button>
                : <button className="bk-minibtn bk-otsecondary" onClick={() => go("myreport")}>Submit report to check out</button>)}
            </div>
          </div>
        </div>
      );
    })()}

    <div className="bk-grid-stats bk-stats3">
      <StatCard label="Today's Tasks" value={tk ? (tk.noWork ? "—" : `${tk.done}/${tk.target}`) : "—"} sub={tk ? (tk.noWork ? "no tasks assigned" : fmtPct(tk.achievement) + " of target") : "no target set"} accent={tk && tk.noWork ? "#6b829c" : (tk && tk.met ? "#2f8f5b" : "#d98c1f")} />
      <StatCard label="Carry-Forward" value={tk ? tk.carry : 0} sub="overdue & open" accent={tk && tk.carry ? "#c0392f" : "#2f8f5b"} />
      <StatCard label="Extra Done" value={tk ? tk.extra : 0} sub="beyond target" accent="#e8b923" />
      <StatCard label="Achievement (mo)" value={perf ? fmtPct(perf.achievement) : "—"} sub="vs capacity" accent={perf && perf.achievement >= 0.8 ? "#1f6f43" : "#9a6510"} />
      <StatCard label="On-Time (mo)" value={perf ? fmtPct(perf.onTime) : "—"} accent="#1f6feb" />
      <StatCard label="Reports Filed" value={reportsCount} sub="daily reports" />
    </div>

    <div className="bk-grid-2">
      {card("Tasks done — last 7 days", <span className="bk-tag">completed/day</span>,
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={week} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e1e8f0" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6b829c" }} />
            <YAxis tick={{ fontSize: 11, fill: "#6b829c" }} width={32} allowDecimals={false} />
            <Tooltip {...TIP} formatter={(v) => v + " tasks"} />
            <RBar dataKey="done" radius={[5, 5, 0, 0]} fill="#1f6feb" />
          </BarChart>
        </ResponsiveContainer>
      )}
      <div className="bk-card bk-panel">
        <div className="bk-panel-head"><h3>My task status</h3><span className="bk-tag">{myTasks.length} total</span></div>
        {statusBreak.length === 0 ? <div className="bk-empty">No tasks yet.</div> : (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusBreak} dataKey="value" nameKey="name" innerRadius={52} outerRadius={84} paddingAngle={2}>
                {statusBreak.map((e, i) => <Cell key={i} fill={TASK_STATUS_COLOR[e.name] || "#7d93ad"} />)}
              </Pie>
              <Tooltip {...TIP} /><Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>

    <div className="bk-card bk-panel">
      <div className="bk-panel-head"><h3>My open tasks</h3><span className="bk-tag">{myOpen.length}</span></div>
      {myOpen.length === 0 ? <div className="bk-empty">Nothing open — nice work.</div> : (
        <table className="bk-table bk-read bk-compact">
          <thead><tr><th>Deliverable</th><th>Client</th><th>Due</th><th>Priority</th><th>Status</th></tr></thead>
          <tbody>{myOpen.slice(0, 10).map((t) => (
            <tr key={t.id}><td><b>{taskLabel(t)}</b></td><td>{t.client || "—"}</td>
              <td className="mono" style={{ color: t.due && t.due < today ? "#c0392f" : "#33506f" }}>{t.due ? prettyDate(t.due) : "—"}</td>
              <td><span style={{ color: TASK_PRIORITY_COLOR[t.priority], fontWeight: 600 }}>{t.priority}</span></td>
              <td><span style={{ color: TASK_STATUS_COLOR[t.status], fontWeight: 600 }}>{t.status}</span></td></tr>
          ))}</tbody>
        </table>
      )}
    </div>
  </>;
}

function EmpTaskCard({ t, today, updateTask, completeTask, toggleWorkday, cloneTask, onTransfer, delTask, onRequestEdit, deliverables, selfName, locked }) {
  const multi = isMulti(t);
  const worked = multi && (t.workedDates || []).includes(today);
  const xferPend = t.transfer && t.transfer.status === "pending";
  const editPend = t.editReq && t.editReq.status === "pending";
  const editRej = t.editReq && t.editReq.status === "rejected";
  const refIsUrl = t.ref && /^https?:\/\//i.test(String(t.ref).trim());
  const done = t.status === "Done" || worked;
  return (
    <div className={"bk-tcard" + (done ? " done" : "")}>
      <span className="bk-tcard-stripe" style={{ background: multi ? "#6b3fc4" : (TASK_STATUS_COLOR[t.status] || "#7d93ad") }} />
      <div className="bk-tcard-body">
        <div className="bk-tcard-head">
          <div className="bk-tcard-title">
            <div className="bk-tcard-named"><span className="bk-tcard-flabel">Deliverable</span><b className="bk-tcard-dname">{t.deliverable || "—"}</b></div>
            <div className="bk-tcard-named"><span className="bk-tcard-flabel">Client</span><b className="bk-tcard-dname">{t.client || "—"}</b></div>
            {multi && <span className="bk-typetag" title="Recurs every day until marked Complete; each worked day counts as one task">Multi-day</span>}
          </div>
          <div className="bk-tcard-head-r">
            <div className="bk-tcard-statuswrap">
              <span className="bk-tcard-flabel">Status</span>
              <div className="bk-tcard-status">
                {locked
                  ? <span className="bk-tcard-fval" style={{ padding: 0, fontWeight: 600, color: TASK_STATUS_COLOR[t.status] || "#7d93ad" }}>{worked ? "Worked today" : t.status}</span>
                  : (multi
                    ? <><button className={"bk-todaytog" + (worked ? " on" : "")} onClick={() => toggleWorkday(t.id, today)} title="Counts one completed task for today">{worked ? <Check size={13} /> : <CircleDot size={13} />} {worked ? "Worked today" : "Mark worked"}</button><button className="bk-completebtn" onClick={() => completeTask(t)}>Complete</button></>
                    : <select className="bk-statussel-card" style={{ color: TASK_STATUS_COLOR[t.status] || "#7d93ad" }} value={t.status} onChange={(e) => e.target.value === "Done" ? completeTask(t) : updateTask(t.id, { status: e.target.value })}>{TASK_STATUS.map((s) => <option key={s}>{s}</option>)}</select>)}
              </div>
            </div>
            {!locked && <div className="bk-tcard-acts">
              {onRequestEdit && <button className="bk-tact" title={editPend ? "Changes awaiting approval" : "Request changes (needs approval)"} disabled={!!editPend} onClick={() => onRequestEdit(t)}><Pencil size={14} /> Edit</button>}
              {cloneTask && <button className="bk-tact" title="Clone this task" onClick={() => cloneTask(t)}><Copy size={14} /> Clone</button>}
              {onTransfer && <button className="bk-tact" title={xferPend ? "Transfer awaiting approval" : "Transfer to someone else"} disabled={!!xferPend} onClick={() => onTransfer(t)}><ArrowRightLeft size={14} /> Transfer</button>}
              {delTask && <button className="bk-tact del" title="Delete" onClick={() => delTask(t.id)}><Trash2 size={14} /> Delete</button>}
            </div>}
          </div>
        </div>
        {t.createdBy && <div className="bk-tcard-byline">Assigned by <b>{t.createdBy === selfName ? "you" : t.createdBy}</b></div>}
        <TaskMeta t={t} />
        {editPend && <div className="bk-tcard-editbanner pending"><Clock size={13} /> Edit request awaiting approval{(t.editReq.fields && (t.editReq.fields.deliverable !== t.deliverable || t.editReq.fields.client !== t.client || t.editReq.fields.due !== t.due || t.editReq.fields.priority !== t.priority)) ? " — current details shown until approved" : ""}</div>}
        {editRej && <div className="bk-tcard-editbanner rej"><X size={13} /> Change request declined{t.editReq.reason ? ` — ${t.editReq.reason}` : ""}</div>}
        <div className="bk-tcard-fields">
          <div className="bk-tcard-f"><span>{multi ? "Deadline" : "Due"}</span><div className="bk-tcard-fval">{t.due ? prettyDate(t.due) : "—"}</div></div>
          <div className="bk-tcard-f"><span>Priority</span><div className="bk-tcard-fval" style={{ color: TASK_PRIORITY_COLOR[t.priority] || "#1f6feb", fontWeight: 600 }}>{t.priority || "Normal"}</div></div>
          <label className="bk-tcard-f"><span>Effort</span>{locked ? <div className="bk-tcard-fval">{bandLabel(taskEffortBand(t, deliverables))}</div> : <EffortChip t={t} deliverables={deliverables} onSet={(v) => updateTask(t.id, { effort: v })} />}</label>
        </div>
        {(t.ref || t.notes) && <div className="bk-tcard-brief">
          {t.ref && (refIsUrl
            ? <a className="bk-tcard-ref" href={t.ref} target="_blank" rel="noreferrer"><Link2 size={13} /> Reference link</a>
            : <span className="bk-tcard-ref static"><Link2 size={13} /> {t.ref}</span>)}
          {t.notes && <div className="bk-tcard-note"><span>Note</span> {t.notes}</div>}
        </div>}
      </div>
    </div>
  );
}

function FilterGroup({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={"bk-fgroup" + (open ? " open" : "")}>
      <button className="bk-fgroup-h" onClick={() => setOpen((o) => !o)}>
        <span className="bk-fgroup-label">{label}</span>
        <span className={"bk-fgroup-val" + (value ? " set" : "")}>{value || "All"}</span>
        <ChevronDown size={13} className="bk-fgroup-chev" />
      </button>
      {open && (
        <div className="bk-fgroup-opts">
          <button className={"bk-fopt" + (!value ? " on" : "")} onClick={() => onChange("")}>All {label.toLowerCase()}s{!value && <Check size={13} />}</button>
          {options.map((o) => <button key={o} className={"bk-fopt" + (value === o ? " on" : "")} onClick={() => onChange(value === o ? "" : o)}>{o}{value === o && <Check size={13} />}</button>)}
        </div>
      )}
    </div>
  );
}

function EditRequestModal({ task, clientNames, delNames, onClose, onSubmit }) {
  const [f, setF] = useState({ deliverable: task.deliverable || "", client: task.client || "", due: task.due || "", priority: task.priority || "Normal" });
  const changed = f.deliverable !== (task.deliverable || "") || f.client !== (task.client || "") || f.due !== (task.due || "") || f.priority !== (task.priority || "Normal");
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal bk-editreq" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head"><div className="bk-editreq-ic"><Pencil size={17} /></div><div className="bk-editreq-htext"><h3>Request changes</h3><p>Effort and status update instantly — these details need an approver's sign-off first.</p></div><button className="bk-icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="bk-editreq-body">
          <label className="bk-field"><span>Deliverable</span><select value={f.deliverable} onChange={(e) => setF({ ...f, deliverable: e.target.value })}><option value="">— Select —</option>{delNames.map((d) => <option key={d}>{d}</option>)}</select></label>
          <label className="bk-field"><span>Client</span><select value={f.client} onChange={(e) => setF({ ...f, client: e.target.value })}><option value="">—</option>{clientNames.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="bk-field"><span>Due date</span><input type="date" value={f.due} onChange={(e) => setF({ ...f, due: e.target.value })} /></label>
          <label className="bk-field"><span>Priority</span><select value={f.priority} onChange={(e) => setF({ ...f, priority: e.target.value })}>{TASK_PRIORITY.map((p) => <option key={p}>{p}</option>)}</select></label>
        </div>
        <div className="bk-editreq-foot">
          <button className="bk-minibtn" onClick={onClose}>Cancel</button>
          <button className="bk-login-btn" disabled={!changed} onClick={() => onSubmit(f)}><Check size={15} /> Send for approval</button>
        </div>
      </div>
    </div>
  );
}

function MyTasks({ data, M, user, addTask, updateTask, completeTask, onTransfer, cloneTask, notify, delTask, toggleWorkday, requestTaskEdit, clientNames, delNames, locked }) {
  const today = todayISO();
  const empObj = data.employees.find((e) => e.name === user.name);
  const ev = evalTaskDay(data, user.name, today, data.settings, empObj);
  const [bucket, setBucket] = useState("open");
  const [fClient, setFClient] = useState("");
  const [fDel, setFDel] = useState("");
  const [fPrio, setFPrio] = useState("");
  const [fBy, setFBy] = useState("");
  const [fQ, setFQ] = useState("");
  const [fOpen, setFOpen] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const activeFilters = [fClient, fDel, fPrio, fBy].filter(Boolean).length + (fQ.trim() ? 1 : 0);
  const mine = data.tasks.filter((t) => t.assignee === user.name);
  const byNames = Array.from(new Set(mine.map((t) => t.createdBy).filter(Boolean))).sort();
  const activeMultiOn = (t, dd) => isMulti(t) && t.status !== "Done" && t.status !== "Blocked" && (!t.createdAt || t.createdAt <= dd) && (!t.due || dd <= t.due);
  const list = mine.filter((t) => {
    if (bucket === "due" && !(isMulti(t) ? activeMultiOn(t, today) : t.due === today)) return false;
    if (bucket === "carry" && !(isMulti(t) ? (t.due && today > t.due && t.status !== "Done" && t.status !== "Blocked") : (t.due && t.due < today && t.status !== "Done" && t.status !== "Blocked"))) return false;
    if (bucket === "open" && !(t.status === "Open" || t.status === "In Progress")) return false;
    if (bucket === "done" && !(isMulti(t) ? (t.workedDates || []).includes(today) : (t.status === "Done" && t.doneAt === today))) return false;
    if (fClient && t.client !== fClient) return false;
    if (fDel && t.deliverable !== fDel) return false;
    if (fPrio && (t.priority || "Normal") !== fPrio) return false;
    if (fBy && t.createdBy !== fBy) return false;
    if (fQ.trim() && ![t.deliverable, t.client, t.notes].some((x) => String(x || "").toLowerCase().includes(fQ.toLowerCase()))) return false;
    return true;
  }).sort((a, b) => (String(a.due) < String(b.due) ? -1 : String(a.due) > String(b.due) ? 1 : 0));
  const firstName = user.name.split(" ")[0];

  return <>
    <div className="bk-hello">
      <div>
        <div className="bk-hello-hi">Today's tasks</div>
        <div className="bk-hello-sub">{dowShort(today)}, {prettyDate(today)} — your target today is {ev.target} task{ev.target === 1 ? "" : "s"}.</div>
      </div>
      <div className={"bk-hello-badge " + (ev.met ? "done" : "todo")}>{ev.met ? <><CheckCircle2 size={16} /> Target met</> : <><ListTodo size={16} /> {ev.done}/{ev.target} done</>}</div>
    </div>

    {locked && <div className="bk-lockbar"><Lock size={15} /> You've checked out for today — your tasks are read-only. Use the <b>Re-check-in</b> button (sidebar or Overview) to make changes again.</div>}

    <div className="bk-grid-stats bk-stats3">
      <StatCard label="Today's Target" value={ev.target} accent="#1f6feb" />
      <StatCard label="Completed" value={ev.done} sub={fmtPct(ev.achievement) + " of target"} accent={ev.met ? "#2f8f5b" : "#d98c1f"} />
      <StatCard label="Still Open" value={ev.openToday} sub="due today" />
      <StatCard label="Carry-Forward" value={ev.carry} sub="from earlier" accent={ev.carry ? "#c0392f" : "#2f8f5b"} />
      <StatCard label="Extra Done" value={ev.extra} sub="beyond target" accent="#e8b923" />
      <StatCard label="Blocked" value={ev.blocked} sub="paused" />
    </div>

    <div className="bk-card bk-tablewrap">
      <div className="bk-panel-head"><h3>Today's tasks</h3><div className="bk-panel-head-r">{!locked && <button className="bk-login-btn bk-addbtn" onClick={() => setShowAdd(true)}><Plus size={15} /> Add a task</button>}<span className="bk-shownpill"><b>{list.length}</b> {list.length === 1 ? "task" : "tasks"}</span></div></div>
      <div className="bk-tasktoolbar">
        <div className="bk-segwrap bk-bucket">
          {[["open", "All open"], ["due", "Due today"], ["carry", "Carry-forward"], ["done", "Done today"], ["all", "Everything"]].map(([k, l]) => (
            <button key={k} className={"bk-segbtn" + (bucket === k ? " on" : "")} onClick={() => setBucket(k)}>{l}</button>
          ))}
        </div>
        <div className="bk-filterdd">
          <button className={"bk-filterbtn" + (fOpen ? " open" : "") + (activeFilters ? " active" : "")} onClick={() => setFOpen((v) => !v)}><Filter size={14} /> Filters{activeFilters > 0 && <span className="bk-filterbadge">{activeFilters}</span>}<ChevronDown size={13} className={"bk-filterchev" + (fOpen ? " open" : "")} /></button>
          {fOpen && <>
            <div className="bk-filterscrim" onClick={() => setFOpen(false)} />
            <div className="bk-filterpanel">
              <div className="bk-filterpanel-h"><b>Filter tasks</b>{activeFilters > 0 && <button className="bk-filterclear" onClick={() => { setFClient(""); setFDel(""); setFPrio(""); setFBy(""); setFQ(""); }}>Clear all</button>}</div>
              <div className="bk-filtersearch"><Search size={14} /><input value={fQ} placeholder="Search deliverable, client…" onChange={(e) => setFQ(e.target.value)} />{fQ && <button onClick={() => setFQ("")}><X size={13} /></button>}</div>
              <FilterGroup label="Client" value={fClient} options={clientNames} onChange={setFClient} />
              <FilterGroup label="Deliverable" value={fDel} options={delNames} onChange={setFDel} />
              <FilterGroup label="Priority" value={fPrio} options={TASK_PRIORITY} onChange={setFPrio} />
              <FilterGroup label="Assigned by" value={fBy} options={byNames} onChange={setFBy} />
            </div>
          </>}
        </div>
      </div>
      {list.length === 0 ? <div className="bk-empty">Nothing in this view.</div> : (
        <div className="bk-tlist">
          {list.map((t) => <EmpTaskCard key={t.id} t={t} today={today} updateTask={updateTask} completeTask={completeTask} toggleWorkday={toggleWorkday} cloneTask={cloneTask} onTransfer={onTransfer} delTask={delTask} onRequestEdit={setEditTask} deliverables={data.deliverables} selfName={user.name} locked={locked} />)}
        </div>
      )}
    </div>

    {showAdd && (
      <div className="bk-modal-scrim" onClick={() => setShowAdd(false)}>
        <div className="bk-modal bk-modal-assign" onClick={(e) => e.stopPropagation()}>
          <div className="bk-modal-head"><h3>Add a task</h3><button className="bk-icon-btn" onClick={() => setShowAdd(false)}><X size={16} /></button></div>
          <div className="bk-modal-body">
            <div className="bk-modalform">
              <p className="bk-note" style={{ margin: "0 0 14px" }}>Pick a client deliverable, or tick <b>Additional</b> for anything else. It's assigned to you for the date you choose.</p>
              <AssignForm data={data} clientNames={clientNames} delNames={delNames} fixedAssignee={user.name} defaultDue={today} user={user} onAdd={addTask} notify={notify} onClose={() => setShowAdd(false)} modal />
            </div>
          </div>
        </div>
      </div>
    )}
    {editTask && <EditRequestModal task={editTask} clientNames={clientNames} delNames={delNames} onClose={() => setEditTask(null)} onSubmit={(fields) => { requestTaskEdit(editTask.id, fields); setEditTask(null); }} />}
  </>;
}


/* ------------------------------------------------------------------ */
/*  ADMIN: users & roles                                               */
/* ------------------------------------------------------------------ */
function UserModal({ data, isOwner, mode, emp, idx, prefill, onClose, onCreate, onSave, lifecycle }) {
  const dom = data.settings.emailDomain || "brandkatha.in";
  const mkName = (f, m, l) => [f, m, l].map((x) => (x || "").trim()).filter(Boolean).join(" ");
  const mkEmail = (f, l) => `${slug(f)}${(l || "").trim() ? "." + slug(l) : ""}@${dom}`.toLowerCase();
  const mkUser = (f, l) => `${slug(f)}${(l || "").trim() ? "." + slug(l) : ""}`.toLowerCase();
  const tmplFor = (access) => ((data.settings.rolePerms && data.settings.rolePerms[access]) || ROLE_PRESETS[access] || []).slice();
  const defCounts = (access) => ({ countAttendance: true, countPerformance: access !== "admin", countCapacity: access !== "admin" });
  const ec = (k, access) => (emp && emp[k] != null ? !!emp[k] : defCounts(access)[k]);
  const init = mode === "edit"
    ? { firstName: emp.firstName || "", middleName: emp.middleName || "", lastName: emp.lastName || "", username: emp.username || "", email: emp.email || "", role: emp.role || "", dept: emp.dept || data.departments[0], access: emp.access || "member", status: emp.status || "Active", dailyTarget: emp.dailyTarget ?? "", salary: emp.salary ?? "", empId: emp.empId || "", joinDate: emp.joinDate || "", pan: emp.pan || "", aadhar: emp.aadhar || "", mobile: emp.mobile || "", bank: emp.bank || "", pin: emp.pin || "", deductions: globalDeds(data.settings).map((c) => { const sv = (emp.deductions || []).find((d) => d.id === c.id || d.name === c.name); return { id: c.id, name: c.name, type: c.type || "fixed", value: sv ? +(sv.value != null ? sv.value : sv.amount) || 0 : 0 }; }), perms: (emp.perms || []).slice(), countAttendance: ec("countAttendance", emp.access || "member"), countPerformance: ec("countPerformance", emp.access || "member"), countCapacity: ec("countCapacity", emp.access || "member"), countSalary: emp.countSalary !== false, personalWorkspace: emp.personalWorkspace !== false }
    : { firstName: "", middleName: "", lastName: "", username: "", email: "", role: "", dept: data.departments[0], access: data.settings.defaultRole || "member", status: "Active", dailyTarget: "", salary: "", empId: "", joinDate: "", pan: "", aadhar: "", mobile: "", bank: "", pin: randPin(), deductions: globalDeds(data.settings).map((c) => ({ id: c.id, name: c.name, type: c.type || "fixed", value: 0 })), perms: tmplFor(data.settings.defaultRole || "member"), personalWorkspace: true, countSalary: true, ...defCounts(data.settings.defaultRole || "member"), ...(prefill || {}) };
  const [f, setF] = useState(init);
  const [showPin, setShowPin] = useState(false);
  const [lc, setLc] = useState(""); // "", revise, exit, rehire
  const [rv, setRv] = useState({ amount: (emp && emp.salary) || "", date: todayISO(), reason: "" });
  const [ex, setEx] = useState({ kind: "Resignation", last: "", reason: "", settleMode: "payday", settleDate: "" });
  const [rh, setRh] = useState({ date: todayISO() });
  const lcf = lifecycle || {};
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const setAccess = (v) => setF((x) => ({ ...x, access: v, perms: tmplFor(v), ...defCounts(v) }));
  const setDed = (i, p) => setF((x) => ({ ...x, deductions: x.deductions.map((d, j) => (j === i ? { ...d, ...p } : d)) }));
  const togglePerm = (pp) => setF((x) => ({ ...x, perms: x.perms.includes(pp) ? x.perms.filter((z) => z !== pp) : [...x.perms, pp] }));
  const cur = data.settings.currency || "₹";
  const save = () => {
    if (!f.firstName.trim()) { alert("First name is required."); return; }
    const name = mkName(f.firstName, f.middleName, f.lastName);
    const email = (f.email.trim() || mkEmail(f.firstName, f.lastName)).toLowerCase();
    const username = (f.username.trim() || mkUser(f.firstName, f.lastName)).toLowerCase();
    const dup = data.employees.some((e, j) => (mode !== "edit" || j !== idx) && (String(e.email || "").toLowerCase() === email || String(e.username || "").toLowerCase() === username));
    if (dup) { alert("That username or email is already in use."); return; }
    const obj = { name, firstName: f.firstName.trim(), middleName: f.middleName.trim(), lastName: f.lastName.trim(), username, email, role: f.role || "Team Member", dept: f.dept, access: f.access, status: f.status, dailyTarget: f.dailyTarget === "" ? "" : +f.dailyTarget, salary: +f.salary || 0, empId: f.empId.trim(), joinDate: f.joinDate, pan: f.pan.trim().toUpperCase(), aadhar: f.aadhar.trim(), mobile: f.mobile.trim(), bank: f.bank.trim(), pin: f.pin || "1234", personalWorkspace: !!f.personalWorkspace, countAttendance: !!f.countAttendance, countPerformance: !!f.countPerformance, countCapacity: !!f.countCapacity, countSalary: !!f.countSalary, deductions: f.deductions.map((d) => ({ id: d.id, name: d.name, type: d.type || "fixed", value: +d.value || 0 })), perms: f.access === "admin" ? tmplFor("admin") : f.perms };
    if (mode === "edit") onSave(idx, obj); else onCreate(obj);
  };
  return (
    <div className="bk-modal-scrim" onClick={onClose}>
      <div className="bk-modal bk-usermodal" onClick={(e) => e.stopPropagation()}>
        <div className="bk-modal-head"><b>{mode === "edit" ? `Edit — ${emp.name}` : "Add new user"}</b><button className="bk-icon-btn" onClick={onClose} title="Close"><X size={16} /></button></div>
        <div className="bk-modal-body bk-modalform">
          <div className="bk-fsec">Personal</div>
          <div className="bk-form-grid">
            <label className="bk-field"><span>First name *</span><input value={f.firstName} placeholder="Anaya" onChange={(e) => set("firstName", e.target.value)} /></label>
            <label className="bk-field"><span>Middle name</span><input value={f.middleName} placeholder="(optional)" onChange={(e) => set("middleName", e.target.value)} /></label>
            <label className="bk-field"><span>Last name</span><input value={f.lastName} placeholder="Shah" onChange={(e) => set("lastName", e.target.value)} /></label>
            <label className="bk-field"><span>Mobile number</span><input value={f.mobile} placeholder="+91 98765 43210" onChange={(e) => set("mobile", e.target.value)} /></label>
          </div>
          <div className="bk-fsec">Login &amp; access</div>
          <div className="bk-form-grid">
            <label className="bk-field"><span>Username</span><input value={f.username} placeholder={mkUser(f.firstName, f.lastName) || "anaya.shah"} onChange={(e) => set("username", e.target.value)} /></label>
            <label className="bk-field"><span>Business email</span><input value={f.email} placeholder={mkEmail(f.firstName, f.lastName) || `name@${dom}`} onChange={(e) => set("email", e.target.value)} /></label>
            <label className="bk-field"><span>Access level</span><select value={f.access} onChange={(e) => setAccess(e.target.value)}>{ROLE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
            {mode === "edit"
              ? <label className="bk-field"><span>Status</span>{(() => { const m = empStatMeta(emp.status); return <div className="bk-lcpill-field"><span className="bk-lcpill" style={{ color: m.c, background: m.b }}>{emp.status}</span></div>; })()}</label>
              : <label className="bk-field"><span>Status</span><select value={f.status} onChange={(e) => set("status", e.target.value)}><option>Active</option><option>Onboarding</option></select></label>}
            <label className="bk-field"><span>Login PIN</span><div className="bk-pinrow"><input type={showPin ? "text" : "password"} value={f.pin} onChange={(e) => set("pin", e.target.value)} /><button className="bk-minibtn" onClick={() => setShowPin((v) => !v)}>{showPin ? "Hide" : "Show"}</button></div></label>
          </div>
          <p className="bk-note" style={{ margin: "0 0 4px" }}>Signs in with <b>{mkUser(f.firstName, f.lastName) || "username"}</b> or <b>{mkEmail(f.firstName, f.lastName) || `name@${dom}`}</b> + PIN. Leave username/email blank to auto-generate.</p>
          {(f.access === "admin" || f.access === "manager") && (
            <label className="bk-switchrow" style={{ marginTop: 6 }}>
              <button className={"bk-switch" + (f.personalWorkspace ? " on" : "")} onClick={() => set("personalWorkspace", !f.personalWorkspace)} aria-label="toggle"><span /></button>
              <div><b>Has a personal workspace</b><small>Adds a Workspace / Console switcher so they can do their own check-in, tasks &amp; reports. Off = console only.</small></div>
            </label>
          )}
          <div className="bk-fsec">Work</div>
          <div className="bk-form-grid">
            <label className="bk-field"><span>Designation</span><input value={f.role} placeholder="e.g. Website Developer" onChange={(e) => set("role", e.target.value)} /></label>
            <label className="bk-field"><span>Department</span><select value={f.dept} onChange={(e) => set("dept", e.target.value)}>{data.departments.map((d) => <option key={d}>{d}</option>)}</select></label>
            <label className="bk-field"><span>Daily target</span><input type="number" value={f.dailyTarget} placeholder={`default ${data.settings.defaultDailyTarget}`} onChange={(e) => set("dailyTarget", e.target.value)} /></label>
          </div>
          <div className="bk-fsec">Counts in team calculations</div>
          <p className="bk-note" style={{ margin: "0 0 8px" }}>Controls whether this person feeds each team module. The <b>Salary</b> toggle decides if their pay is counted as a company expense in Finance, margins &amp; cost-per-task — or kept for reference only (still shown on their payslip). Admins default to attendance only.</p>
          <div className="bk-countrow">
            <label className="bk-switchrow"><button className={"bk-switch" + (f.countAttendance ? " on" : "")} onClick={() => set("countAttendance", !f.countAttendance)} aria-label="toggle"><span /></button><div><b>Attendance</b><small>Appears in attendance tracking &amp; reports</small></div></label>
            <label className="bk-switchrow"><button className={"bk-switch" + (f.countPerformance ? " on" : "")} onClick={() => set("countPerformance", !f.countPerformance)} aria-label="toggle"><span /></button><div><b>Performance</b><small>Scored on tasks; shows in leaderboards</small></div></label>
            <label className="bk-switchrow"><button className={"bk-switch" + (f.countCapacity ? " on" : "")} onClick={() => set("countCapacity", !f.countCapacity)} aria-label="toggle"><span /></button><div><b>Capacity</b><small>Counts toward team workload planning</small></div></label>
            <label className="bk-switchrow"><button className={"bk-switch" + (f.countSalary ? " on" : "")} onClick={() => set("countSalary", !f.countSalary)} aria-label="toggle"><span /></button><div><b>Salary in finances</b><small>{f.countSalary ? "Counted as a company expense in Finance, margins & cost-per-task" : "Reference only — kept on the profile/payslip, not in company expenses"}</small></div></label>
          </div>
          <div className="bk-fsec">Identity &amp; bank</div>
          <div className="bk-form-grid">
            <label className="bk-field"><span>Employee ID</span><input value={f.empId} placeholder="e.g. BK107" onChange={(e) => set("empId", e.target.value)} /></label>
            <label className="bk-field"><span>Date of joining</span><input type="date" value={f.joinDate} onChange={(e) => set("joinDate", e.target.value)} /></label>
            <label className="bk-field"><span>PAN number</span><input value={f.pan} placeholder="ABCDE1234F" onChange={(e) => set("pan", e.target.value)} /></label>
            <label className="bk-field"><span>Aadhaar number</span><input value={f.aadhar} placeholder="1234 5678 9012" onChange={(e) => set("aadhar", e.target.value)} /></label>
            <label className="bk-field"><span>Bank account no.</span><input value={f.bank} placeholder="account number" onChange={(e) => set("bank", e.target.value)} /></label>
          </div>
          <div className="bk-fsec">Payroll — salary structure</div>
          <div className="bk-form-grid">
            <label className="bk-field"><span>Monthly salary (gross)</span><input type="number" value={f.salary} placeholder="0" onChange={(e) => set("salary", e.target.value)} /></label>
          </div>
          <p className="bk-note" style={{ margin: "0 0 8px" }}>Components are defined in <b>Settings → Payroll</b>. Enter each one's value for this person — a <b>₹ amount</b> or a <b>%</b> of the gross salary. They resolve to rupee figures in payruns &amp; payslips. Net take-home = salary − deductions.</p>
          <div className="bk-deducts">
            {f.deductions.length === 0 && <div className="bk-empty">No deduction components yet — add them under <b>Settings → Payroll</b>, then set values here.</div>}
            {f.deductions.map((d, i) => {
              const amt = resolveDed(d, +f.salary || 0); const isPct = d.type === "percent";
              return (
                <div key={d.id || i} className="bk-deduct-row bk-deduct-urow">
                  <div className="bk-deduct-uname">{d.name || "Untitled"}<span className={"bk-deduct-tt" + (isPct ? " pct" : "")}>{isPct ? "%" : cur}</span></div>
                  <div className="bk-deduct-amt"><span>{isPct ? "%" : cur}</span><input type="number" min="0" step={isPct ? "0.5" : "1"} value={d.value} onChange={(e) => setDed(i, { value: e.target.value === "" ? 0 : +e.target.value })} /></div>
                  <div className="bk-deduct-res">{isPct ? <>= <b>{fmtINR(amt)}</b></> : <span className="bk-deduct-resmuted">fixed</span>}</div>
                </div>
              );
            })}
          </div>
          <div className="bk-deduct-foot">
            <span className="bk-note" style={{ margin: 0 }}>Total deductions: <b>{fmtINR(f.deductions.reduce((s, d) => s + resolveDed(d, +f.salary || 0), 0))}</b> · Net take-home: <b>{fmtINR((+f.salary || 0) - f.deductions.reduce((s, d) => s + resolveDed(d, +f.salary || 0), 0))}</b></span>
          </div>
          {mode === "edit" && lcf.reviseSalary && <>
            <div className="bk-fsec">Lifecycle &amp; history</div>
            <div className="bk-lcbox">
              <div className="bk-lcrow">
                <div className="bk-lcmeta">
                  {(() => { const m = empStatMeta(emp.status); return <span className="bk-lcpill" style={{ color: m.c, background: m.b }}>{emp.status}</span>; })()}
                  {emp.joinDate && <span className="bk-lcdate">Joined {emp.joinDate}</span>}
                  {emp.status === "Notice" && emp.exitDate && <span className="bk-lcdate">Last day {emp.exitDate}</span>}
                  {emp.status === "Exited" && <span className="bk-lcdate">Exited {emp.exitDate || "—"}</span>}
                  {(emp.status === "Notice" || emp.status === "Exited") && emp.settleDate && <span className="bk-lcdate bk-lcsettle">F&amp;F {emp.settleDate}</span>}
                </div>
                <div className="bk-lcbtns">
                  <button className="bk-minibtn" onClick={() => setLc(lc === "revise" ? "" : "revise")}><IndianRupee size={13} /> Revise salary</button>
                  {emp.status === "Onboarding" && lcf.activateEmp && <button className="bk-minibtn bk-okbtn" onClick={() => { lcf.activateEmp(emp.name); onClose(); }}><Check size={13} /> Complete onboarding</button>}
                  {(emp.status === "Active" || emp.status === "Onboarding") && <button className="bk-minibtn bk-warn" onClick={() => setLc(lc === "exit" ? "" : "exit")}><LogOut size={13} /> Begin exit</button>}
                  {emp.status === "Notice" && <><button className="bk-minibtn bk-danger" onClick={() => { lcf.completeExit(emp.name); onClose(); }}><Ban size={13} /> Mark exited</button><button className="bk-minibtn" onClick={() => { lcf.cancelExit(emp.name); onClose(); }}><Undo2 size={13} /> Cancel exit</button></>}
                  {(emp.status === "Exited" || emp.status === "Inactive") && <button className="bk-minibtn" onClick={() => setLc(lc === "rehire" ? "" : "rehire")}><Undo2 size={13} /> Re-hire</button>}
                </div>
              </div>
              {lc === "revise" && (
                <div className="bk-lcform">
                  <div className="bk-form-grid">
                    <label className="bk-field"><span>New monthly salary</span><input type="number" value={rv.amount} onChange={(e) => setRv({ ...rv, amount: e.target.value })} /></label>
                    <label className="bk-field"><span>Effective from</span><input type="date" value={rv.date} onChange={(e) => setRv({ ...rv, date: e.target.value })} /></label>
                    <label className="bk-field"><span>Reason</span><input value={rv.reason} placeholder="Appraisal, promotion, correction…" onChange={(e) => setRv({ ...rv, reason: e.target.value })} /></label>
                  </div>
                  <p className="bk-note" style={{ margin: "2px 0 8px" }}>Current <b>{fmtINR(+emp.salary || 0)}</b> → New <b>{fmtINR(+rv.amount || 0)}</b> ({(+rv.amount || 0) >= (+emp.salary || 0) ? "+" : ""}{fmtINR((+rv.amount || 0) - (+emp.salary || 0))}). Saved to salary history; future payruns use the new figure from the effective month.</p>
                  <button className="bk-login-btn bk-slipdl" disabled={!rv.amount || !rv.date} onClick={() => { lcf.reviseSalary(emp.name, +rv.amount, rv.date, rv.reason); onClose(); }}><Check size={14} /> Apply revision</button>
                </div>
              )}
              {lc === "exit" && (() => {
                const gross = +emp.salary || 0; const last = ex.last;
                const ffYm = last ? ymOf(last) : ymOf(todayISO());
                const dim = daysInMonthYM(ffYm); const dom = last ? Math.min(+String(last).slice(8, 10), dim) : dim;
                const proR = Math.round(gross * dom / dim);
                const ded = empDeductions(emp, data.settings).reduce((s, c) => s + resolveDed(c, proR), 0);
                const net = proR - ded;
                const autoSettle = settleDateFor(last, data.settings);
                const settleDate = ex.settleMode === "custom" ? (ex.settleDate || autoSettle) : autoSettle;
                const pdSet = data.settings.payroll && data.settings.payroll.payDay;
                return (
                  <div className="bk-lcform">
                    <div className="bk-form-grid">
                      <label className="bk-field"><span>Type</span><select value={ex.kind} onChange={(e) => setEx({ ...ex, kind: e.target.value })}><option>Resignation</option><option>Termination</option><option>End of contract</option></select></label>
                      <label className="bk-field"><span>Last working day</span><input type="date" value={ex.last} onChange={(e) => setEx({ ...ex, last: e.target.value })} /></label>
                      <label className="bk-field"><span>Reason / note</span><input value={ex.reason} placeholder="(optional)" onChange={(e) => setEx({ ...ex, reason: e.target.value })} /></label>
                    </div>
                    <div className="bk-settle">
                      <span className="bk-settle-lbl">Final settlement date</span>
                      <div className="bk-settle-modes">
                        <button type="button" className={"bk-settle-mode" + (ex.settleMode !== "custom" ? " on" : "")} onClick={() => setEx({ ...ex, settleMode: "payday" })}>On the pay day{pdSet ? ` (${ordinal(+pdSet)})` : ""}</button>
                        <button type="button" className={"bk-settle-mode" + (ex.settleMode === "custom" ? " on" : "")} onClick={() => setEx({ ...ex, settleMode: "custom", settleDate: ex.settleDate || autoSettle })}>Custom date</button>
                      </div>
                      {ex.settleMode === "custom"
                        ? <input type="date" className="bk-settle-date" value={ex.settleDate || autoSettle} min={last || undefined} onChange={(e) => setEx({ ...ex, settleDate: e.target.value })} />
                        : <div className="bk-settle-auto">{last ? <>Settles on <b>{prettyDate(settleDate)}</b>{pdSet ? "" : " · pay day not set, using month-end"}</> : "Set a last working day first"}</div>}
                    </div>
                    <div className="bk-ffbox">
                      <div className="bk-ffhead">Full &amp; final estimate{last ? ` — ${monthOf(last)}` : ""}</div>
                      <div className="bk-ffline"><span>Pro-rated salary ({dom}/{dim} days)</span><b>{fmtINR(proR)}</b></div>
                      <div className="bk-ffline"><span>Less deductions</span><b>−{fmtINR(ded)}</b></div>
                      <div className="bk-ffline bk-fftot"><span>Estimated net settlement</span><b>{fmtINR(net)}</b></div>
                      {last && <div className="bk-ffline bk-ffsettle"><span>Settles on</span><b>{prettyDate(settleDate)}</b></div>}
                      <p className="bk-note" style={{ margin: "6px 0 0" }}>Estimate only. They move to <b>Notice</b> and stay on payroll (paid) until the last working day; finalise the exact figure in the <b>{last ? monthOf(last) : "final"}</b> payrun via paid/LOP days. They drop off automatically the following month.</p>
                    </div>
                    <button className="bk-login-btn bk-slipdl bk-dangerbtn" disabled={!ex.last} onClick={() => { lcf.beginExit(emp.name, ex.last, ex.kind, ex.reason, settleDate, ex.settleMode === "custom" ? "custom" : "payday"); onClose(); }}><LogOut size={14} /> Start exit process</button>
                  </div>
                );
              })()}
              {lc === "rehire" && (
                <div className="bk-lcform">
                  <div className="bk-form-grid"><label className="bk-field"><span>Re-joining date</span><input type="date" value={rh.date} onChange={(e) => setRh({ date: e.target.value })} /></label></div>
                  <button className="bk-login-btn bk-slipdl" onClick={() => { lcf.rehireEmp(emp.name, rh.date); onClose(); }}><Check size={14} /> Re-hire</button>
                </div>
              )}
              {Array.isArray(emp.salaryHistory) && emp.salaryHistory.length > 0 && (
                <div className="bk-lchist"><div className="bk-lchist-h">Salary history</div>{[...emp.salaryHistory].reverse().map((h, i) => (<div key={i} className="bk-lchist-row"><span>{h.from}</span><b>{fmtINR(h.amount)}</b><small>{h.reason || ""}</small></div>))}</div>
              )}
              {Array.isArray(emp.history) && emp.history.length > 0 && (
                <div className="bk-lchist"><div className="bk-lchist-h">Activity log</div>{[...emp.history].reverse().slice(0, 12).map((h, i) => (<div key={i} className="bk-lclog"><span className="bk-lclog-d">{(h.at || "").slice(0, 10)}</span><span>{h.detail}</span>{h.by && <small>· {h.by}</small>}</div>))}</div>
              )}
            </div>
          </>}
          {f.access === "manager" && <>
            <div className="bk-fsec">Module permissions</div>
            {isOwner ? <>
              <p className="bk-note" style={{ margin: "0 0 8px" }}>Which console modules this manager can open.</p>
              <div className="bk-permgrid">
                {ALL_PERMS.filter((pp) => pp !== "users" && pp !== "settings").map((pp) => { const on = f.perms.includes(pp); return <button key={pp} className={"bk-permchip" + (on ? " on" : "")} onClick={() => togglePerm(pp)}>{on ? <Check size={13} /> : <Plus size={13} />} {TITLES[pp] || pp}</button>; })}
              </div>
            </> : <>
              <p className="bk-note" style={{ margin: "0 0 8px" }}>Module access is managed by the owner (Settings → Role Templates). These are this manager's current modules.</p>
              <div className="bk-permgrid bk-locked">{ALL_PERMS.filter((pp) => pp !== "users" && pp !== "settings" && f.perms.includes(pp)).map((pp) => <div key={pp} className="bk-permchip on locked"><Check size={13} /> {TITLES[pp] || pp}</div>)}</div>
            </>}
          </>}
          {f.access === "admin" && <><div className="bk-fsec">Module permissions</div><div className="bk-empty">Admin module access is set by the owner under Settings → Role Templates and applies to all admins.</div></>}
        </div>
        <div className="bk-modal-foot">
          <button className="bk-minibtn" onClick={onClose}>Cancel</button>
          <button className="bk-login-btn bk-slipdl" onClick={save}><Check size={15} /> {mode === "edit" ? "Save changes" : "Create user"}</button>
        </div>
      </div>
    </div>
  );
}

function UsersAdmin({ data, isOwner, addUser, updateEmp, setAccess, onDelete, lifecycle }) {
  const dom = data.settings.emailDomain || "brandkatha.in";
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const counts = { admin: 0, manager: 0, member: 0 };
  data.employees.forEach((e) => { counts[e.access] = (counts[e.access] || 0) + 1; });
  const list = data.employees.map((e, i) => ({ e, i })).filter(({ e }) => !q.trim() || [e.name, e.email, e.username, e.dept, e.role, e.empId].some((x) => String(x || "").toLowerCase().includes(q.toLowerCase())));
  return <>
    <div className="bk-grid-stats">
      <StatCard label="Total Users" value={data.employees.length} accent="#1f6feb" />
      <StatCard label="Admins" value={counts.admin || 0} accent="#c0392f" />
      <StatCard label="Managers" value={counts.manager || 0} accent="#d98c1f" />
      <StatCard label="Employees" value={counts.member || 0} accent="#2f8f5b" />
    </div>
    <p className="bk-note bk-tip">Everyone signs in with their <b>username or business email</b> + PIN. Emails default to <b>firstname.lastname@{dom}</b>. <b>Admin</b> = full console + settings; <b>Manager</b> = only granted modules; <b>Employee</b> = personal workspace only. Click any row to open the full profile.</p>
    <div className="bk-card bk-tablewrap">
      <div className="bk-tabletools">
        <div className="bk-search"><input value={q} placeholder="Search name, ID, email…" onChange={(e) => setQ(e.target.value)} />{q && <button onClick={() => setQ("")}><X size={13} /></button>}</div>
        <button className="bk-login-btn bk-addtoggle" onClick={() => setModal({ mode: "create" })}><UserPlus size={15} /> Add user</button>
      </div>
      <table className="bk-table bk-read bk-usertable">
        <thead><tr><th>Name</th><th>Username</th><th>Department</th><th>Access</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {list.map(({ e, i }) => (
            <tr key={i} className="bk-rowclick" onClick={() => setModal({ mode: "edit", i, emp: e })}>
              <td><b>{e.name}</b><div className="bk-rownote">{e.role}{e.empId ? " · " + e.empId : ""}</div><div className="bk-rownote bk-mobonly">{e.username}</div></td>
              <td className="mono">{e.username || "—"}</td>
              <td><span className="bk-dept" style={{ color: DEPT_COLORS[e.dept] }}>{e.dept}</span></td>
              <td onClick={(ev) => ev.stopPropagation()}><select value={e.access} onChange={(ev) => setAccess(i, ev.target.value)} className={"bk-rolesel r-" + e.access}>{ROLE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></td>
              <td>{(() => { const m = empStatMeta(e.status); return <span className="bk-lcpill" style={{ color: m.c, background: m.b }}>{e.status}{e.status === "Notice" && e.exitDate ? ` · ${e.exitDate}` : ""}</span>; })()}</td>
              <td className="bk-actcell" onClick={(ev) => ev.stopPropagation()}>
                <button className="bk-icon-btn" title="Edit" onClick={() => setModal({ mode: "edit", i, emp: e })}><Pencil size={14} /></button>
                <button className="bk-icon-btn" title="Delete" onClick={() => { if (confirm(`Remove ${e.name}?`)) onDelete(i); }}><Trash2 size={15} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {list.length === 0 && <div className="bk-empty">No users match "{q}".</div>}
    </div>
    {modal && <UserModal data={data} isOwner={isOwner} mode={modal.mode} emp={modal.emp} idx={modal.i} prefill={modal.prefill} onClose={() => setModal(null)} onCreate={(obj) => { addUser(obj); setModal(null); }} onSave={(i, patch) => { updateEmp(i, patch); setModal(null); }} lifecycle={lifecycle} />}
  </>;
}



/* ------------------------------------------------------------------ */
/*  STYLES                                                            */
/* ------------------------------------------------------------------ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
:root{
  --serif:'Poppins',-apple-system,sans-serif; --sans:'Poppins',-apple-system,sans-serif; --mono:'Poppins',ui-monospace,monospace;
  --ink:#0b2545; --ink2:#33506f; --muted:#6b829c; --line:#e1e8f0; --line2:#eef2f7;
  --canvas:#f2f6fc; --panel:#ffffff; --card:#ffffff; --side:#0b2545; --side2:#0f2e57; --accent:#1f6feb; --accent2:#0b4ea2; --brand-grad:linear-gradient(100deg,#2f80ed,#0b4ea2); --brand-soft:#e7f0fd;
}
*{box-sizing:border-box}
.bk-root{display:flex;min-height:100vh;background:var(--canvas);color:var(--ink);font-family:var(--sans);font-size:14px;line-height:1.45}
.bk-root *::-webkit-scrollbar{height:9px;width:9px}.bk-root *::-webkit-scrollbar-thumb{background:#c2d3e6;border-radius:6px}
.bk-loading{padding:40px;font-family:var(--sans);color:#6b829c}
.mono,.bk-stat-value,.bk-util .mono{font-variant-numeric:tabular-nums}

/* sidebar */
.bk-side{width:248px;flex-shrink:0;background:var(--side);color:#dbe6f4;display:flex;flex-direction:column;padding:22px 14px;position:sticky;top:0;height:100vh;overflow-y:auto}
.bk-brand{display:flex;align-items:center;gap:12px;padding:4px 8px 22px}
.bk-logo{width:44px;height:44px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.bk-logo img{width:100%;height:100%;object-fit:contain;display:block}
.bk-brand-name{font-family:var(--serif);font-weight:600;font-size:18px;color:#fff;letter-spacing:.2px}
.bk-brand-sub{font-size:11px;color:#8aa4c6;letter-spacing:.08em;text-transform:uppercase}
.bk-login-hint{font-size:12px;color:var(--ink2);background:var(--brand-soft);border:1px solid var(--line);border-radius:9px;padding:10px 12px;margin:0 0 6px;line-height:1.5}
.bk-modeswitch{display:flex;gap:4px;margin:0 14px 14px;padding:4px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:10px}
.bk-modeswitch button{flex:1;border:none;background:transparent;color:#9fb6d4;font-family:inherit;font-size:12.5px;font-weight:600;padding:8px 6px;border-radius:7px;cursor:pointer;transition:.15s}
.bk-modeswitch button:hover{color:#fff}
.bk-modeswitch button.on{background:var(--brand-grad,#2f80ed);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.bk-nav-group{margin-bottom:16px}
.bk-nav-label{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#6987ad;padding:6px 10px}
.bk-nav-grouptog{display:flex;align-items:center;justify-content:space-between;width:100%;background:none;border:none;cursor:pointer;font-family:var(--sans);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#6987ad;padding:6px 10px;font-weight:700}
.bk-nav-grouptog:hover{color:#bcd0ec}
.bk-groupchev{transition:transform .18s ease}
.bk-groupchev.open{transform:rotate(180deg)}
.bk-side-foot{margin-top:auto;display:flex;flex-direction:column;gap:10px;padding-top:14px}
.bk-side-daybtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;background:#fff;color:var(--accent);border:none;border-radius:11px;padding:11px 12px;font-family:var(--sans);font-weight:700;font-size:13.5px;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.18);transition:transform .12s,filter .12s}
.bk-side-daybtn:hover:not(:disabled){filter:brightness(.97);transform:translateY(-1px)}
.bk-side-daybtn.report{color:#b3771a}
.bk-side-daybtn.out{color:#2f8f5b}
.bk-side-daybtn.done,.bk-side-daybtn.wait{color:#6b829c;cursor:default;box-shadow:none;background:rgba(255,255,255,.85)}
.bk-side-daybtn:disabled{cursor:default}
.bk-lockbar{display:flex;align-items:center;gap:9px;background:#eef2f7;border:1px solid var(--line);color:var(--ink2);border-radius:11px;padding:11px 15px;margin:0 0 16px;font-size:13px}
.bk-lockbar b{color:var(--ink)}
.bk-checkin-tick.wait{color:#b3771a}
.bk-side-foot .bk-reset{margin-top:0}
.bk-side-profile{display:flex;align-items:center;gap:11px;width:100%;padding:11px 10px;border-radius:11px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);cursor:pointer;text-align:left;font-family:var(--sans);transition:background .15s}
.bk-side-profile:hover{background:rgba(255,255,255,.1)}
.bk-side-pchev{color:#7c93b4;flex-shrink:0;margin-left:auto}
.bk-side-av{width:38px;height:38px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:13px;position:relative;cursor:pointer;overflow:hidden}
.bk-avatar-input{display:none}
.bk-profilebody{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.bk-profile-av{width:96px;height:96px;border-radius:24px;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:32px;flex-shrink:0}
.bk-profile-id{display:flex;flex-direction:column;gap:2px}
.bk-profile-id b{font-size:17px;color:var(--ink)}
.bk-profile-id span{font-size:12.5px;color:var(--muted);font-weight:600}
.bk-profile-acts{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:2px}
.bk-profile-upload{width:auto;padding:10px 18px;cursor:pointer}
.bk-viewtog,.bk-scopetog{flex-shrink:0}
.bk-viewtog .bk-segbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 30px;font-size:13.5px}
.bk-viewtog svg{margin-top:-1px}
@media(max-width:600px){.bk-viewtog{display:flex;width:100%}.bk-viewtog .bk-segbtn{flex:1;padding:10px 12px}}
.bk-metricrow{display:flex;align-items:stretch;background:var(--card);border:1px solid var(--line);border-radius:13px;padding:2px;margin-bottom:12px;overflow-x:auto;box-shadow:0 1px 2px rgba(16,40,80,.04)}
.bk-metric{flex:1;min-width:92px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:11px 12px;border-right:1px solid var(--line);text-align:center}
.bk-metric:last-child{border-right:none}
.bk-metric-v{font-size:19px;font-weight:800;line-height:1;color:var(--ink);letter-spacing:-.01em}
.bk-metric-l{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);white-space:nowrap}
.bk-daterange-pick{position:relative;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.bk-daterange-pick svg{color:var(--ink2)}
.bk-daterange-pick input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
@media(max-width:560px){.bk-metric{min-width:84px;padding:9px 8px}.bk-metric-v{font-size:17px}}
.bk-taskbar{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:var(--card);border:1px solid var(--line);border-radius:13px;padding:9px 11px;margin-bottom:14px;box-shadow:0 1px 2px rgba(16,40,80,.04)}
.bk-taskbar-nav{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.bk-daterange{display:flex;align-items:center;gap:2px;background:#f2f6fc;border:1px solid var(--line);border-radius:10px;padding:3px}
.bk-daterange button{width:30px;height:30px;border:none;background:none;border-radius:8px;cursor:pointer;color:var(--ink2);display:flex;align-items:center;justify-content:center}
.bk-daterange button:hover{background:#e3ebf6;color:var(--accent)}
.bk-daterange-lab{min-width:148px;text-align:center;font-size:13px;font-weight:600;color:var(--ink)}
.bk-datebtn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--ink2);cursor:pointer;transition:all .12s}
.bk-datebtn:hover{border-color:var(--accent);color:var(--accent)}
.bk-datebtn input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
.bk-todaypill{height:34px;padding:0 14px;border:1px solid var(--line);background:var(--card);border-radius:9px;font-family:var(--sans);font-size:12.5px;font-weight:600;color:var(--accent);cursor:pointer;transition:all .12s}
.bk-todaypill:hover{background:#eef4ff;border-color:var(--accent)}
.bk-calempsel{height:34px;border:1px solid var(--line);border-radius:9px;padding:0 10px;font-family:var(--sans);font-size:13px;background:var(--card);color:var(--ink);cursor:pointer}
@media(max-width:600px){.bk-taskbar{gap:9px}.bk-taskbar-nav{width:100%}.bk-daterange{flex:1}.bk-daterange-lab{min-width:0;flex:1}}
.bk-weekstrip{display:flex;align-items:stretch;gap:8px;margin:0 0 16px}
.bk-weeknav{flex-shrink:0;width:32px;border:1px solid var(--line);background:var(--card);border-radius:9px;cursor:pointer;color:var(--ink2);font-size:18px;line-height:1}
.bk-weeknav:hover{background:#eef3f9}
.bk-weekdays{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;flex:1}
.bk-weekpill{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px 7px;border:1px solid var(--line);background:var(--card);border-radius:11px;cursor:pointer;transition:all .12s}
.bk-weekpill:hover{border-color:var(--accent);background:#f3f8ff}
.bk-weekpill.sel{border-color:var(--accent);background:#e9f1ff;box-shadow:0 0 0 1px var(--accent) inset}
.bk-weekpill.off{background:#f5f7fa}
.bk-weekdow{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.bk-weeknum{font-size:17px;font-weight:700;color:var(--ink);width:27px;height:27px;display:flex;align-items:center;justify-content:center;border-radius:50%}
.bk-weeknum.today{background:var(--accent);color:#fff}
.bk-weekhint{display:flex;align-items:center;gap:4px;min-height:14px}
.bk-weekhint small{font-size:10.5px;font-weight:700;color:var(--ink2)}
.bk-weekempty{color:var(--line)!important}
.bk-weekdot{width:7px;height:7px;border-radius:50%;display:inline-block;flex-shrink:0}
.bk-weekdot.good{background:#2f8f5b}.bk-weekdot.mid{background:#e0a013}.bk-weekdot.warn{background:#d0473a}.bk-weekdot.todo{background:#7d93ad}
.bk-calwrap{padding:16px}
.bk-callegend{display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:11.5px;color:var(--ink2);margin-bottom:12px}
.bk-callegk{display:flex;align-items:center;gap:5px}
.bk-calgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:7px}
.bk-calhead{margin-bottom:7px}
.bk-caldow{text-align:center;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);padding:2px}
.bk-calcell{display:flex;flex-direction:column;gap:5px;min-height:104px;padding:7px 8px;border:1px solid var(--line);border-radius:10px;background:var(--card);cursor:pointer;text-align:left;transition:all .12s;overflow:hidden}
.bk-calcell:hover{border-color:var(--accent);box-shadow:0 4px 14px rgba(31,111,235,.12)}
.bk-calcell.empty{border:none;background:none;cursor:default;min-height:0}
.bk-calcell.good{background:#eef8f1}.bk-calcell.mid{background:#fdf6e6}.bk-calcell.warn{background:#fcecea}.bk-calcell.rest{background:#f5f7fa}
.bk-calcell.today{border-color:var(--accent);box-shadow:0 0 0 1.5px var(--accent) inset}
.bk-calcell-top{display:flex;align-items:center;justify-content:space-between}
.bk-caldate{font-size:13.5px;font-weight:700;color:var(--ink)}
.bk-calcount{font-size:10.5px;font-weight:700;color:var(--ink2);background:rgba(255,255,255,.65);border-radius:6px;padding:1px 6px}
.bk-calrest{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:var(--muted)}
.bk-calchips{display:flex;flex-direction:column;gap:3px;min-width:0}
.bk-calchip{display:flex;align-items:center;gap:5px;font-size:10.5px;font-weight:600;color:var(--ink);background:rgba(255,255,255,.78);border:1px solid rgba(0,0,0,.05);border-radius:6px;padding:2px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.bk-calchip.done{color:#1f6f43}.bk-calchip.over{color:#b3392b}
.bk-chipdot{width:6px;height:6px;border-radius:50%;flex-shrink:0;background:#7d93ad}
.bk-chipdot.done{background:#2f8f5b}.bk-chipdot.over{background:#d0473a}.bk-chipdot.todo{background:#3f7fe0}
.bk-calmore{font-size:10px;font-weight:600;color:var(--muted);padding-left:2px}
@media(max-width:720px){.bk-calcell{min-height:84px}.bk-calchip{font-size:9.5px}.bk-weeknum{font-size:15px}}
.bk-av-img{width:100%;height:100%;object-fit:cover;display:block}
.bk-av-edit{position:absolute;right:-3px;bottom:-3px;width:17px;height:17px;border-radius:50%;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;border:2px solid var(--side)}
.bk-side-av:hover .bk-av-edit{background:var(--accent2)}
.bk-side-pinfo{display:flex;flex-direction:column;min-width:0;line-height:1.3}
.bk-side-pinfo b{font-size:13px;color:#eaf1fb;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bk-side-pinfo span{font-size:11px;color:#94abca}
.bk-nav-item{display:flex;align-items:center;gap:11px;width:100%;border:none;background:none;color:#b6c8e0;font-family:var(--sans);font-size:13.5px;font-weight:500;padding:9px 11px;border-radius:9px;cursor:pointer;text-align:left;transition:all .15s}
.bk-nav-item:hover{background:rgba(255,255,255,.07);color:#fff}
.bk-nav-item.active{background:linear-gradient(100deg,var(--side-active),var(--side-active2));color:#fff}
.bk-nav-item.active svg{color:var(--side-icon)}
.bk-navbadge{margin-left:auto;min-width:20px;height:19px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;background:#d98c1f;border-radius:10px;padding:0 6px;flex-shrink:0}
.bk-reset{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:8px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#9fb6d4;font-family:var(--sans);font-size:12.5px;padding:10px;border-radius:9px;cursor:pointer;transition:all .15s}
.bk-reset:hover{background:rgba(192,57,33,.25);color:#ffd2c6;border-color:transparent}

/* main */
.bk-main{flex:1;min-width:0;display:flex;flex-direction:column}
.bk-top{display:flex;align-items:flex-end;justify-content:space-between;padding:26px 34px 18px;border-bottom:1px solid var(--line)}
.bk-crumb{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:600}
.bk-h1{font-family:var(--serif);font-weight:600;font-size:27px;margin:3px 0 0;color:var(--ink);letter-spacing:-.3px}
.bk-top-right{display:flex;align-items:center;gap:14px}
.bk-notifwrap{position:relative}
.bk-bellbtn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border:1px solid var(--line);background:var(--panel);color:var(--ink2);border-radius:9px;cursor:pointer;transition:all .14s}
.bk-bellbtn:hover{border-color:var(--accent);color:var(--accent)}
.bk-bellbtn.has{color:var(--accent)}
.bk-bellbadge{position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#c0392f;color:#fff;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid var(--panel)}
.bk-notifscrim{position:fixed;inset:0;z-index:40}
.bk-notifpanel{position:absolute;top:46px;right:0;width:330px;max-width:86vw;background:var(--panel);border:1px solid var(--line);border-radius:13px;box-shadow:0 16px 44px rgba(11,37,69,.18);z-index:41;overflow:hidden}
.bk-notifhead{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line);font-size:13.5px}
.bk-notifempty{display:flex;flex-direction:column;align-items:center;gap:8px;padding:28px 16px;color:#2f8f5b;font-size:13px;font-weight:600}
.bk-notifrow{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:none;background:none;border-bottom:1px solid var(--line);padding:12px 14px;cursor:pointer;font-family:var(--sans);font-size:13px;color:var(--ink);transition:background .12s}
.bk-notifrow:last-child{border-bottom:none}
.bk-notifrow:hover{background:#f5f9ff}
.bk-notiftext{flex:1;line-height:1.35}
.bk-notifrow svg{color:var(--muted);flex-shrink:0}
.bk-notifdot{width:8px;height:8px;border-radius:50%;flex-shrink:0;background:var(--accent)}
.bk-notifrow.tone-warn .bk-notifdot{background:#d98c1f}
.bk-notifrow.tone-bad .bk-notifdot{background:#c0392f}
.bk-notifrow.tone-info .bk-notifdot{background:#1f6feb}
.bk-auditbox{margin-top:10px;border:1px solid var(--line);border-radius:10px;background:#f8fbff;padding:0 12px}
.bk-auditbox summary{cursor:pointer;padding:10px 0;font-size:12px;font-weight:600;color:var(--ink2);display:flex;align-items:center;gap:7px;list-style:none}
.bk-auditbox summary::-webkit-details-marker{display:none}
.bk-auditbox summary svg{color:var(--muted)}
.bk-auditlist{padding:2px 0 10px;border-top:1px dashed var(--line)}
.bk-auditrow{display:flex;align-items:baseline;gap:10px;font-size:12px;padding:5px 0;border-bottom:1px solid var(--line)}
.bk-auditrow:last-child{border-bottom:none}
.bk-audit-d{color:var(--muted);font-size:11px;white-space:nowrap;width:118px;flex-shrink:0;font-variant-numeric:tabular-nums}
.bk-audit-by{font-weight:700;color:var(--ink);width:96px;flex-shrink:0}
.bk-audit-x{color:var(--ink2);flex:1}
@media(max-width:600px){.bk-audit-d{width:84px}.bk-audit-by{width:auto}.bk-auditrow{flex-wrap:wrap;gap:2px 10px}}
.bk-trendtable td.c,.bk-trendtable th.c{text-align:center}
.bk-effchip{display:inline-flex;align-items:center;gap:3px;margin-top:5px;padding:2px 4px 2px 6px;border:1px solid var(--line);border-radius:7px;background:#f6f8fb;color:var(--muted);width:fit-content}
.bk-effchip.set{background:#eef4ff;border-color:#cfe0fb;color:#2c5fb3}
.bk-effchip svg{flex-shrink:0;opacity:.8}
.bk-effchip select{border:none;background:transparent;font-family:var(--sans);font-size:11px;font-weight:600;color:inherit;cursor:pointer;padding:1px 2px;max-width:120px}
.bk-effchip select:focus{outline:none}
.bk-guide{display:grid;grid-template-columns:212px 1fr;gap:24px;align-items:start}
.bk-guide-toc{position:sticky;top:14px;background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:10px;display:flex;flex-direction:column;gap:2px}
.bk-guide-toc-h{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);padding:6px 10px}
.bk-guide-link{text-align:left;border:none;background:none;font-family:var(--sans);font-size:12.5px;color:var(--ink2);padding:7px 10px;border-radius:8px;cursor:pointer;transition:all .12s}
.bk-guide-link:hover{background:#f2f6fc;color:var(--ink)}
.bk-guide-link.on{background:#eef4ff;color:var(--accent);font-weight:600}
.bk-guide-body{min-width:0;display:flex;flex-direction:column;gap:14px}
.bk-guide-sec{background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:20px 22px;scroll-margin-top:14px}
.bk-guide-sec h2{font-size:17px;color:var(--ink);margin:0 0 10px}
.bk-guide-sec h3{font-size:13.5px;color:var(--ink);margin:16px 0 7px;font-weight:700}
.bk-guide-def{display:flex;gap:12px;padding:7px 0;border-bottom:1px dashed var(--line);font-size:13px;line-height:1.55}
.bk-guide-def:last-child{border-bottom:none}
.bk-guide-def>b{flex-shrink:0;width:128px;color:var(--ink)}
.bk-guide-def>span{color:var(--ink2)}
@media(max-width:560px){.bk-guide-def{flex-direction:column;gap:2px}.bk-guide-def>b{width:auto}}
.bk-guide-sec p{font-size:13.5px;line-height:1.6;color:var(--ink2);margin:0 0 10px}
.bk-guide-eg{display:flex;gap:12px;background:#f6faff;border:1px solid #d7e6fb;border-radius:10px;padding:12px 14px;margin-top:4px}
.bk-guide-eg>div{font-size:13px;line-height:1.55;color:var(--ink2)}
.bk-guide-egtag{flex-shrink:0;align-self:flex-start;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--accent);background:#e3edfd;border-radius:5px;padding:3px 8px;margin-top:1px}
.bk-guide-tip2{display:flex;gap:12px;background:#fdf8ee;border:1px solid #f0e0bf;border-radius:10px;padding:12px 14px;margin-top:8px}
.bk-guide-tip2>div{font-size:13px;line-height:1.55;color:#6b5a36}
.bk-guide-tiptag{flex-shrink:0;align-self:flex-start;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#9a6510;background:#f6e7c6;border-radius:5px;padding:3px 8px;margin-top:1px}
.bk-guide-steps{margin:6px 0 12px;padding-left:0;list-style:none;counter-reset:gstep}
.bk-guide-steps li{position:relative;padding:8px 0 8px 38px;font-size:13.5px;line-height:1.55;color:var(--ink2);border-bottom:1px solid #eef2f7}
.bk-guide-steps li:last-child{border-bottom:none}
.bk-guide-steps li::before{counter-increment:gstep;content:counter(gstep);position:absolute;left:0;top:7px;width:24px;height:24px;border-radius:50%;background:#eef4ff;color:var(--accent);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}
.bk-flow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0 12px}
.bk-flowchip{border:1.5px solid var(--line);color:var(--ink2);border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600;background:var(--panel)}
.bk-flowarrow{color:var(--muted);font-weight:700}
.bk-guide-viz{background:#f8fbff;border:1px solid var(--line);border-radius:10px;padding:14px;margin:4px 0 12px}
.bk-vizrow{display:flex;gap:18px;font-size:13px;font-weight:600;color:var(--ink2);margin-bottom:8px}
.bk-vizach{margin-left:auto;color:#1f6f43}
.bk-vizbar{height:9px;background:#eef2f7;border-radius:6px;overflow:hidden}
.bk-vizbar i{display:block;height:9px;background:linear-gradient(90deg,#2f80ed,#1f6f43)}
@media(max-width:760px){.bk-guide{grid-template-columns:1fr}.bk-guide-toc{position:static;flex-direction:row;flex-wrap:wrap;overflow-x:auto}}
.bk-tipstoggle{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--panel);color:var(--muted);font-family:var(--sans);font-size:12px;font-weight:600;padding:7px 11px;border-radius:9px;cursor:pointer;transition:all .14s}
.bk-tipstoggle.on{color:var(--accent);border-color:#bcd6ff;background:#eef4ff}
.bk-tipstoggle:hover{border-color:var(--accent)}
.tips-hidden .bk-help{display:none}
.tips-hidden .bk-tip{display:none}
@media(max-width:600px){.bk-tipstoggle span,.bk-tipstoggle{font-size:0}.bk-tipstoggle svg{font-size:16px}}
.bk-month{font-size:12.5px;color:var(--muted);font-family:var(--mono)}
.bk-saved{font-size:11px;font-weight:600;padding:3px 11px;border-radius:20px;background:#e8eef6;color:var(--muted);letter-spacing:.04em}
.bk-saved.on{background:#e7f3ec;color:#1f6f43}
.bk-content{padding:24px 34px 48px}
.bk-content>*{margin-bottom:18px}
.bk-content>*:last-child{margin-bottom:0}
.bk-dashbar{display:flex;justify-content:flex-end}
.bk-dashedit .bk-subhead:first-of-type{margin-top:6px;padding-top:0;border-top:none}
.bk-dashgroup{margin-bottom:10px}
.bk-dashgroup:first-of-type .bk-subhead{border-top:none;padding-top:0;margin-top:4px}
.bk-dashgroup-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.bk-dashgroup-acts{display:flex;gap:6px}
.bk-dashcount{font-size:11px;color:var(--muted);font-weight:600}
.bk-dashlist{display:flex;flex-direction:column;gap:7px;margin:6px 0 8px}
.bk-dashitem{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#f6faff;border:1px solid var(--line);border-radius:10px;padding:9px 13px;transition:opacity .15s}
.bk-dashitem.off{background:#fafbfc;opacity:.62}
.bk-dashitem-name{display:flex;flex-direction:column;flex:1;font-size:13px;font-weight:600;color:var(--ink);min-width:0}
.bk-dashitem-name small{font-weight:400;font-size:11px;color:var(--muted);margin-top:1px}
.bk-dashitem-acts{display:flex;align-items:center;gap:4px}
.bk-dashvis{display:flex;align-items:center;gap:6px;flex-shrink:0}
.bk-vischk{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:600;color:var(--muted);background:#fff;border:1px solid var(--line);border-radius:7px;padding:4px 9px;cursor:pointer;user-select:none;transition:.14s}
.bk-vischk input{margin:0;cursor:pointer}
.bk-vischk.on{color:var(--accent2);border-color:#bcd6fb;background:var(--brand-soft)}
.bk-apptable th.c,.bk-apptable td.c{text-align:center;width:96px}
.bk-apptoggle{width:18px;height:18px;cursor:pointer;accent-color:var(--accent)}
.bk-extrachk{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--ink2);margin:2px 0 12px;cursor:pointer}
.bk-delivrow{display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:4px}
.bk-assignform .bk-form-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:820px){.bk-assignform .bk-form-grid{grid-template-columns:1fr 1fr}}
.bk-deliv-main{flex:1;min-width:240px}
.bk-deliv-main .bk-hint{display:inline;margin:0 0 0 6px;font-family:var(--sans)}
.bk-optional{display:inline;font-style:normal;font-weight:600;font-size:10.5px;color:var(--muted);margin-left:5px}
.bk-extratoggle{display:flex;align-items:center;gap:10px;cursor:pointer;flex-shrink:0;max-width:330px;padding-bottom:9px}
.bk-extratoggle input{width:17px;height:17px;flex-shrink:0;accent-color:var(--accent);cursor:pointer}
.bk-extratoggle-txt{display:flex;flex-direction:column;line-height:1.25}
.bk-extratoggle-txt b{font-size:12.5px;color:var(--ink);font-weight:700}
.bk-extratoggle-txt em{font-style:normal;font-size:11px;color:var(--muted)}
@media(max-width:560px){.bk-delivrow{gap:10px}.bk-extratoggle{padding-bottom:0}}
.bk-extrachk input{width:16px;height:16px;accent-color:var(--accent);cursor:pointer;flex-shrink:0}
.bk-taskmeta{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin-top:4px}
.bk-metatime{font-size:10px;color:var(--muted);background:#f0f4fa;border-radius:5px;padding:1px 6px;letter-spacing:.02em}
.bk-metatag{font-size:10px;font-weight:700;border-radius:5px;padding:1px 6px;letter-spacing:.03em}
.bk-metatag.extra{color:#9a6a00;background:#fdf2d8}
.bk-metatag.ot{color:#0b7a8c;background:#dff3f6}
.bk-metatag.pend{color:#7a5a12;background:#fff3cf}
.bk-metatag.rej{color:#b03a21;background:#fbe3dc}
.bk-tasktoolbar-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.bk-tasktoolbar-r select{border:1px solid var(--line);background:#fff;border-radius:9px;padding:9px 13px;font-family:var(--sans);font-size:13px;color:var(--ink2);cursor:pointer;line-height:1.2}
.bk-tasktoolbar-r select:hover{border-color:var(--accent)}
.bk-taskbar .bk-segbtn.on{background:var(--accent);color:#fff;box-shadow:0 1px 4px rgba(31,111,235,.32)}
.bk-empaccord{display:flex;flex-direction:column;gap:10px}
.bk-empcard{border:1px solid var(--line);border-radius:12px;background:#fff;overflow:hidden}
.bk-empcard.open{border-color:var(--accent);box-shadow:0 4px 16px rgba(31,111,235,.08)}
.bk-emphead{display:flex;align-items:center;gap:14px;width:100%;border:none;background:none;padding:13px 16px;cursor:pointer;text-align:left;font-family:var(--sans)}
.bk-emphead:hover{background:#f6faff}
.bk-empchev{color:var(--muted);transition:transform .18s;flex-shrink:0}
.bk-empcard.open .bk-empchev{transform:rotate(90deg);color:var(--accent)}
.bk-empname{display:flex;flex-direction:column;flex:1;min-width:0}
.bk-empname b{font-size:14px;color:var(--ink);font-weight:600}
.bk-empname small{font-size:11px;font-weight:600}
.bk-empmetric{display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0}
.bk-empmetric b{font-size:14px;color:var(--ink);font-variant-numeric:tabular-nums}
.bk-empmetric em{font-size:9px;color:var(--muted);font-style:normal;letter-spacing:.03em;text-transform:uppercase}
.bk-empach{font-size:12px;font-weight:700;padding:3px 9px;border-radius:7px;flex-shrink:0}
.bk-empach.good{color:#1f6f43;background:#e7f3ec}
.bk-empach.mid{color:#9a6a00;background:#fdf2d8}
.bk-empach.warn{color:#b03a21;background:#fbe3dc}
.bk-empach.none{color:#6b829c;background:#eef2f7}
.bk-nowork-note{display:flex;align-items:center;gap:7px;background:#f4f7fb;border:1px solid #e1e8f0;color:#52677e}
.bk-nowork-note svg{flex-shrink:0;color:#8a9cb0}
.bk-empcarry{font-size:10.5px;font-weight:700;color:#b03a21;background:#fbe3dc;border-radius:6px;padding:3px 8px;flex-shrink:0}
.bk-empcount{min-width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--accent2);background:var(--brand-soft);border-radius:7px;flex-shrink:0}
.bk-empbody{padding:2px 16px 16px;border-top:1px solid var(--line)}
.bk-emptarget{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding:12px 0;justify-content:space-between}
.bk-emptarget-set{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.bk-emptarget-set>span{font-size:12px;font-weight:600;color:var(--ink2)}
.bk-emptarget-set em{font-size:11px;color:var(--muted);font-style:normal}
.bk-emptarget-stats{display:flex;gap:14px;font-size:12px;color:var(--ink2)}
.bk-emptarget-stats b{color:var(--ink)}
.bk-emptarget-stats b.warn{color:#b03a21}
.bk-empassign{margin:6px 0 14px}
.bk-apprlist{display:flex;flex-direction:column;gap:10px}
.bk-apprcard{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;border:1px solid var(--line);border-radius:11px;padding:12px 15px;background:#fff}
.bk-apprmain{flex:1;min-width:220px;display:flex;flex-direction:column;gap:4px}
.bk-apprtitle{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;color:var(--ink)}
.bk-apprtag{font-size:9.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;border-radius:5px;padding:2px 7px}
.bk-apprtag.task{color:var(--accent2);background:var(--brand-soft)}
.bk-apprtag.xfer{color:#7a4fb0;background:#f0e9fb}
.bk-apprtag.ot{color:#9a6a00;background:#fdf2d8}
.bk-apprtag.recheck{color:#0b7a8c;background:#dff3f6}
.bk-otpanel .bk-panel-head{margin-bottom:6px}
.bk-otrow{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:10px 0;border-top:1px solid var(--line)}
.bk-otrow:first-of-type{border-top:none}
.bk-otinfo{display:flex;flex-direction:column;gap:2px;flex:1;min-width:220px;font-size:13.5px;color:var(--ink)}
.bk-otinfo .bk-checkin-sub{font-size:12px}
.bk-apprmeta{display:flex;flex-wrap:wrap;gap:6px;font-size:12px;color:var(--ink2)}
.bk-apprmeta.sub{font-size:11px;color:var(--muted)}
.bk-apprbtns{display:flex;gap:8px;flex-shrink:0}
.bk-apprrej{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.bk-apprrej input{padding:7px 10px;border:1px solid var(--line);border-radius:8px;font-family:var(--sans);font-size:12.5px;min-width:200px}
.bk-apprbtn{display:inline-flex;align-items:center;gap:5px;padding:8px 14px;border-radius:8px;font-family:var(--sans);font-size:12.5px;font-weight:600;cursor:pointer;border:1px solid transparent}
.bk-apprbtn.ok{color:#fff;background:#2f8f5b;border-color:#2f8f5b}
.bk-apprbtn.ok:hover{background:#267a4c}
.bk-apprbtn.no{color:#b03a21;background:#fff;border-color:#e0a99c}
.bk-apprbtn.no:hover{background:#fdf5f3}
.bk-pendbox{margin-top:12px;font-size:12.5px;color:#7a5a12;background:#fff7e6;border:1px solid #f0dca0;border-radius:9px;padding:10px 13px}
.bk-attnamesub{font-size:10px;font-weight:600;color:#b06a12;margin-top:2px;white-space:nowrap}
.bk-attflags{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.bk-attedit-times{align-items:center;gap:18px}
.bk-field.bk-field-tm{margin-bottom:0;display:inline-flex;align-items:center;gap:8px;min-width:0;width:auto}
.bk-field.bk-field-tm .bk-timefield select{width:auto;min-width:50px}
.bk-field.bk-field-tm>span{display:inline-block;margin:0;white-space:nowrap;color:var(--ink2);font-weight:600}
.bk-field.bk-field-tm select{width:auto}
.bk-hlogged{margin-left:auto;font-weight:600;color:var(--ink2)}
.bk-attflag{font-size:11.5px;font-weight:600;border-radius:7px;padding:4px 10px}
.bk-attflag.ok{color:#1f6f43;background:#e7f3ec}
.bk-attflag.late{color:#9a6a00;background:#fdf2d8}
.bk-attflag.early{color:#b03a21;background:#fbe3dc}
.bk-attflag.none{color:var(--muted);background:#f0f4fa}
.bk-dashitem-acts .bk-icon-btn{border:1px solid var(--line);background:#fff;color:var(--ink2)}
.bk-dashitem-acts .bk-icon-btn:hover:not(:disabled){border-color:var(--accent);color:var(--accent2)}
.bk-dashitem-acts .bk-icon-btn:disabled{opacity:.3;cursor:not-allowed}
.bk-switch{position:relative;width:38px;height:22px;border-radius:20px;border:none;background:#cbd5e1;cursor:pointer;flex-shrink:0;transition:background .18s;padding:0}
.bk-switch.on{background:var(--brand-grad)}
.bk-logorow{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.bk-logoprev{width:72px;height:72px;border-radius:14px;border:1px solid var(--line);background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0}
.bk-logoprev img{max-width:100%;max-height:100%;object-fit:contain}
.bk-logoacts{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.bk-uploadbtn{display:inline-flex;align-items:center;gap:6px;cursor:pointer}
.bk-thememode{max-width:320px}
.bk-colorrow{display:flex;gap:20px;flex-wrap:wrap;margin-bottom:6px}
.bk-colorpick{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--ink2)}
.bk-colorpick span{font-weight:500}
.bk-colorpick input[type=color]{width:42px;height:34px;border:1px solid var(--line);border-radius:8px;background:#fff;cursor:pointer;padding:2px}
.bk-colorpick b{font-family:var(--mono);font-size:12px;color:var(--muted);text-transform:uppercase}
.bk-palettes{display:flex;gap:9px;flex-wrap:wrap}
.bk-palette{width:46px;height:30px;border-radius:8px;border:1px solid rgba(0,0,0,.08);cursor:pointer;transition:transform .12s}
.bk-palette:hover{transform:scale(1.08)}
.bk-themeprev{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.bk-themeprev-bar{display:flex;align-items:center;padding:14px 20px;border-radius:12px;color:#fff;font-weight:700;font-size:15px;min-width:160px}
.bk-themeprev-chip{padding:8px 16px;border-radius:20px;color:#fff;font-size:12.5px;font-weight:600}
.bk-switchrow{display:flex;align-items:center;gap:13px;margin:8px 0 6px}
.bk-switchrow small{display:block;font-size:11.5px;color:var(--muted);margin-top:1px}
.bk-switchrow b{font-size:13.5px;color:var(--ink)}
.bk-deducts{display:flex;flex-direction:column;gap:8px;margin:4px 0 10px}
.bk-deduct-row{display:flex;align-items:center;gap:10px}
.bk-deduct-type{flex:0 0 auto;border:1px solid var(--line);background:#fff;border-radius:8px;padding:8px 10px;font-family:var(--sans);font-size:12.5px;color:var(--ink2);cursor:pointer}
.bk-deduct-uname{flex:1;min-width:0;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--ink)}
.bk-deduct-tt{font-size:10px;font-weight:700;color:var(--muted);background:#eef2f7;border-radius:5px;padding:2px 6px}
.bk-deduct-tt.pct{color:#1f6f43;background:#e7f5ec}
.bk-deduct-res{flex:0 0 96px;text-align:right;font-size:12.5px;color:var(--ink2)}
.bk-deduct-resmuted{color:var(--muted);font-size:11.5px}
.bk-deduct-name{flex:1;min-width:0}
.bk-deduct-amt{display:flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:0 10px}
.bk-deduct-amt span{color:var(--muted);font-size:13px}
.bk-deduct-amt input{border:none;width:90px;padding:8px 0;background:transparent}
.bk-deduct-foot{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.bk-lcpill{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;border-radius:7px;padding:3px 10px;white-space:nowrap}
.bk-lcpill-field{display:flex;align-items:center;height:38px}
.bk-lcbox{border:1px solid var(--line);border-radius:12px;padding:14px;background:#f8fbff;margin-bottom:6px}
.bk-lcrow{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.bk-lcmeta{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.bk-lcdate{font-size:12px;color:var(--ink2);font-weight:600}
.bk-lcsettle{color:#1c5fc4}
.bk-lcbtns{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.bk-minibtn.bk-warn{color:#b3791b;border-color:#e7d3a8}
.bk-minibtn.bk-okbtn{color:#1f6f43;border-color:#bfe3cc}
.bk-minibtn.bk-okbtn:hover{background:#e7f5ec}
.bk-minibtn.bk-warn:hover{background:#fdf3e2}
.bk-lcform{margin-top:12px;padding-top:12px;border-top:1px dashed var(--line)}
.bk-dangerbtn{background:#c0392f!important}
.bk-ffbox{border:1px solid #e6ccc4;background:#fdf6f4;border-radius:10px;padding:12px 14px;margin:4px 0 10px}
.bk-settle{border:1px solid var(--line);background:#f8fbff;border-radius:10px;padding:11px 13px;margin:4px 0 10px}
.bk-settle-lbl{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin-bottom:8px}
.bk-settle-modes{display:flex;gap:8px;margin-bottom:9px;flex-wrap:wrap}
.bk-settle-mode{flex:1;min-width:130px;border:1.5px solid var(--line);background:#fff;color:var(--ink2);border-radius:9px;padding:9px 12px;font-size:12.5px;font-weight:600;cursor:pointer;transition:all .14s;font-family:var(--sans)}
.bk-settle-mode:hover{border-color:#b9cbe6}
.bk-settle-mode.on{background:#e8f0fe;border-color:#1f6feb;color:#1c5fc4;box-shadow:0 1px 4px rgba(31,111,235,.12)}
.bk-settle-date{width:100%;border:1px solid var(--line);background:#fff;border-radius:9px;padding:9px 11px;font-family:var(--sans);font-size:13.5px;color:var(--ink)}
.bk-settle-date:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-settle-auto{font-size:13px;color:var(--ink2)}
.bk-settle-auto b{color:var(--ink)}
.bk-ffsettle{border-top:1px dashed #e6ccc4;margin-top:4px;padding-top:7px}
.bk-ffsettle b{color:#1c5fc4}
.bk-ffhead{font-size:12px;font-weight:700;color:#8a3b2c;text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px}
.bk-ffline{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--ink2);padding:3px 0}
.bk-ffline b{color:var(--ink);font-variant-numeric:tabular-nums}
.bk-fftot{border-top:1px solid #e6ccc4;margin-top:4px;padding-top:7px;font-size:14px}
.bk-fftot b{color:#8a3b2c;font-size:15px}
.bk-lchist{margin-top:12px}
.bk-lchist-h{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin-bottom:6px}
.bk-lchist-row{display:flex;align-items:center;gap:12px;font-size:12.5px;padding:4px 0;border-bottom:1px solid var(--line)}
.bk-lchist-row span{width:96px;color:var(--ink2)}
.bk-lchist-row b{width:90px;text-align:right;font-variant-numeric:tabular-nums}
.bk-lchist-row small{color:var(--muted);flex:1}
.bk-lclog{display:flex;align-items:baseline;gap:8px;font-size:12.5px;padding:3px 0;color:var(--ink2)}
.bk-lclog-d{color:var(--muted);font-size:11px;white-space:nowrap;width:78px;flex-shrink:0}
.bk-lclog small{color:var(--muted)}
.bk-tasktoolbar{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:14px}
.bk-gentasks{width:auto!important;padding:9px 16px!important;flex-shrink:0;white-space:nowrap}
.bk-tasktoolbar .bk-bucket{margin:0;flex:1;min-width:240px}
.bk-addtoggle{width:auto!important;padding:10px 18px!important;flex-shrink:0}
.bk-addtoggle.open{background:#eef2f7!important;color:var(--ink2)!important}
.bk-scopehint{font-size:12px;color:var(--muted);margin-left:auto;align-self:center}
.bk-switch span{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .18s;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.bk-switch.on span{transform:translateX(16px)}
.bk-minibtn.on{background:var(--brand-grad);color:#fff;border-color:transparent}
.bk-top-left{display:flex;align-items:flex-end;gap:14px;min-width:0}
.bk-hamburger,.bk-navclose{display:none}
.bk-hamburger{background:#fff;border:1px solid var(--line);border-radius:9px;padding:7px;color:var(--ink2);cursor:pointer;align-items:center;justify-content:center;margin-bottom:2px}
.bk-hamburger:hover{border-color:var(--accent);color:var(--accent2)}
.bk-navclose{background:none;border:none;color:#9fb6d4;cursor:pointer;margin-left:auto;padding:4px}
.bk-navscrim{position:fixed;inset:0;background:rgba(8,20,40,.5);z-index:40}

/* ===================== RESPONSIVE (see end of stylesheet) ===================== */

/* cards & grids */
.bk-card{background:var(--panel);border:1px solid var(--line);border-radius:15px;box-shadow:0 1px 2px rgba(11,37,69,.04)}
.bk-grid-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:14px;margin-bottom:18px}
.bk-grid-stats>*{min-width:0}
.bk-grid-stats.bk-stats3{grid-template-columns:repeat(3,minmax(0,1fr))}
.bk-grid-stats.bk-stats4{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:880px){.bk-grid-stats.bk-stats3,.bk-grid-stats.bk-stats4{grid-template-columns:repeat(2,minmax(0,1fr))}}
.bk-grid-stats::-webkit-scrollbar{display:none}
.bk-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px}
.bk-stat{padding:18px 20px}
.bk-stat-big{grid-row:span 1}
.bk-stat-label{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:600}
.bk-stat-value{font-family:var(--serif);font-weight:600;font-size:24px;margin-top:5px;color:var(--ink);letter-spacing:-.4px}
.bk-stat-sub{font-size:12px;color:var(--muted);margin-top:3px}
.bk-panel{padding:18px 20px}
.bk-panel-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.bk-panel-head h3{font-family:var(--serif);font-weight:600;font-size:16px;margin:0;color:var(--ink)}
.bk-sub{font-family:var(--serif);font-weight:600;font-size:16px;margin:4px 0 8px;color:var(--ink)}
.bk-tag{font-size:11px;color:var(--muted);background:var(--canvas);padding:3px 10px;border-radius:20px;font-weight:500}
.bk-tag.ok{background:#e7f3ec;color:#1f6f43}.bk-tag.warn{background:#f8e3de;color:#b03a21}
.bk-note{font-size:12.5px;color:var(--ink2);background:#eef4fd;border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:8px;padding:10px 13px;margin:0 0 14px}

/* tables */
.bk-tablewrap{overflow-x:auto;padding:8px}
.bk-tablewrap>.bk-panel-head{padding:6px 8px 0}
.bk-tablewrap>.bk-tabletools{padding:4px 8px 0}
.bk-tablewrap>.bk-note,.bk-tablewrap>.bk-segwrap,.bk-tablewrap>.bk-filters,.bk-tablewrap>.bk-attrange{margin-left:8px;margin-right:8px}
.bk-table{width:100%;border-collapse:collapse;font-size:13px}
.bk-table th{text-align:left;font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);font-weight:700;padding:12px 14px;border-bottom:2px solid var(--line);background:#f5f8fc}
.bk-table th.r{text-align:right}
.bk-table td{padding:3px 6px;border-bottom:1px solid var(--line2);vertical-align:middle}
.bk-table td.r{text-align:right;padding-right:12px}
.bk-table input,.bk-table select{width:100%;border:1px solid transparent;background:transparent;font-family:var(--sans);font-size:13px;color:var(--ink);padding:7px 8px;border-radius:7px;transition:all .12s}
.bk-table input:hover,.bk-table select:hover{background:#eef4fd}
.bk-table input:focus,.bk-table select:focus{outline:none;background:#fff;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-table.bk-read td{padding:11px 14px}
.bk-table.bk-read tbody tr:nth-child(even)>td{background:#f9fbfe}
.bk-table.bk-read tbody tr:hover>td{background:#eaf3ff}
.bk-table.bk-read tbody tr:last-child>td{border-bottom:none}
.bk-ro{color:var(--muted);font-family:var(--mono);font-size:12px}
.bk-actcell{text-align:center}
.mono{font-family:var(--mono);font-size:12.5px}
.bk-icon-btn{border:none;background:none;color:#9fb2c9;cursor:pointer;padding:6px;border-radius:6px;display:inline-flex;transition:all .12s}
.bk-icon-btn:hover{background:#fdeae4;color:#c0392f}
.bk-add{display:inline-flex;align-items:center;gap:7px;margin:8px 8px 6px;background:var(--canvas);border:1px dashed #b9cce4;color:var(--ink2);font-family:var(--sans);font-size:12.5px;font-weight:600;padding:8px 14px;border-radius:9px;cursor:pointer;transition:all .14s}
.bk-add:hover{background:#eef4fd;border-color:var(--accent);color:var(--accent2)}
.bk-add-sm{font-size:12px;padding:6px 11px;margin:8px 0 2px}
.bk-commitbtn{display:inline-flex;align-items:center;gap:5px;background:#eef4fd;border:1px solid var(--line);color:var(--accent2);font-family:var(--sans);font-size:12px;font-weight:600;padding:6px 11px;border-radius:8px;cursor:pointer;white-space:nowrap;transition:all .14s}
.bk-commitbtn:hover{background:#e0ecfb;border-color:var(--accent)}
.bk-commitbtn.on{background:var(--brand-grad);color:#fff;border-color:transparent}
.bk-rowopen>td{background:#f7fafe}
.bk-subrow>td{background:#f2f7fd;padding:0 14px 14px;border-bottom:2px solid var(--line)}
.bk-commitpanel{padding:14px 0 4px}
.bk-commit-head{display:flex;align-items:center;gap:7px;font-size:13px;color:var(--ink2);margin:2px 0 10px}
.bk-commit-table{background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden}
.bk-commit-table td,.bk-commit-table th{padding:7px 10px}
.bk-compact td,.bk-compact th{padding:7px 10px}

/* pills, bars */
.bk-pill{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;padding:3px 10px;border-radius:20px;white-space:nowrap}
.bk-dot{width:6px;height:6px;border-radius:50%}
.bk-bar{flex:1;height:7px;background:#e3eaf3;border-radius:5px;overflow:hidden;min-width:54px}
.bk-bar-fill{height:100%;border-radius:5px;transition:width .3s}
.bk-util{display:flex;align-items:center;gap:9px}.bk-util .mono{min-width:46px;text-align:right;color:var(--ink2)}
.bk-monthbar{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid var(--line);border-radius:11px;padding:11px 16px;margin:0 0 16px}
.bk-monthbar-info{display:flex;align-items:center;gap:7px;font-size:13px;color:var(--ink2);white-space:nowrap}
.bk-monthbar-track{flex:1;height:7px;background:#e8eef6;border-radius:5px;overflow:hidden;min-width:80px}
.bk-monthbar-fill{height:100%;background:linear-gradient(90deg,#2f80ed,#0a3d7a);border-radius:5px;transition:width .3s}
.bk-monthbar-pct{font-size:12px;color:var(--muted);white-space:nowrap}
.bk-projchip{display:inline-block;font-family:var(--mono);font-size:12px;font-weight:600;color:var(--accent2);background:#eef4fd;border:1px solid #d7e4f7;border-radius:6px;padding:3px 8px}
.bk-projchip.muted{color:#90a0b3;background:#f1f4f8;border-color:#e2e8f0}
.bk-help{margin:0 0 16px}
.bk-help-toggle{display:inline-flex;align-items:center;gap:7px;background:#eef4fd;border:1px solid var(--line);color:var(--accent2);font-family:var(--sans);font-size:12.5px;font-weight:600;padding:8px 13px;border-radius:9px;cursor:pointer;transition:all .14s}
.bk-help-toggle:hover{background:#e0ecfb;border-color:var(--accent)}
.bk-help-toggle.on{background:var(--brand-grad);color:#fff;border-color:transparent}
.bk-help-body{margin-top:10px;background:#f7fafe;border:1px solid var(--line);border-radius:11px;padding:6px 16px}
.bk-help-item{padding:11px 0;border-bottom:1px solid var(--line)}
.bk-help-item:last-child{border-bottom:none}
.bk-help-term{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:3px}
.bk-help-term b{font-size:13.5px;color:var(--ink)}
.bk-help-formula{font-family:var(--mono);font-size:11.5px;color:var(--accent2);background:#eaf1fb;border:1px solid #d7e4f7;border-radius:6px;padding:2px 7px}
.bk-help-desc{font-size:12.5px;color:var(--ink2);line-height:1.55}
.bk-weekchips{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 4px}
.bk-weekchip{border:1px solid var(--line);background:#fff;color:var(--ink2);border-radius:9px;padding:9px 15px;font-size:13px;font-weight:600;cursor:pointer;transition:all .14s}
.bk-weekchip:hover{border-color:var(--accent)}
.bk-weekchip.on{background:var(--brand-grad);color:#fff;border-color:transparent}
.bk-holadd{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0 14px}
.bk-holadd input{border:1px solid var(--line);border-radius:8px;padding:9px 11px;font-family:var(--sans);font-size:13px}
.bk-holadd input[type=date]{font-family:var(--mono)}
.bk-attlegend{display:flex;align-items:center;gap:7px;font-size:11.5px;color:var(--muted);flex-wrap:wrap}
.bk-attlegend i{width:11px;height:11px;border-radius:3px;display:inline-block;margin-left:6px}
.bk-attlegend i.present{background:#2f8f5b}.bk-attlegend i.half{background:#d98c1f}.bk-attlegend i.wfh{background:#1f6feb}.bk-attlegend i.absent{background:#f2c0c0}.bk-attlegend i.hol{background:#e4e9f0}
.bk-attgrid-scroll{overflow-x:auto;margin-top:4px}
.bk-attgrid{border-collapse:collapse;font-size:11px}
.bk-attgrid th{padding:3px 0;text-align:center;color:var(--muted);font-weight:600;min-width:26px}
.bk-attgrid th span{display:block;font-size:9px;color:var(--muted2,#9fb0c4)}
.bk-attgrid th.off{color:#b9c4d2}
.bk-attgrid th.bk-attname,.bk-attgrid td.bk-attname{position:sticky;left:0;background:#fff;text-align:left;min-width:120px;padding-right:10px;z-index:1;white-space:nowrap}
.bk-attgrid td.bk-attname .bk-dept{font-size:10px;border:1px solid var(--line);border-radius:4px;padding:0 4px;margin-left:3px}
.bk-attcell{width:26px;height:26px;text-align:center;font-weight:700;font-size:10px;border:1px solid #eef2f7;cursor:pointer;position:relative;color:#fff}
.bk-attcell.present{background:#2f8f5b}.bk-attcell.half{background:#d98c1f}.bk-attcell.wfh{background:#1f6feb}
.bk-attcell.absent{background:#fbeaea;color:#c0392f}
.bk-attcell.wknd,.bk-attcell.hol{background:repeating-linear-gradient(45deg,#eef2f7,#eef2f7 3px,#f7fafe 3px,#f7fafe 6px);cursor:default}
.bk-attcell.future{background:#fff;cursor:default}
.bk-attcell.sel{outline:2px solid var(--accent);outline-offset:-2px;z-index:2}
.bk-attcell .bk-tagdot{position:absolute;top:2px;right:2px;width:5px;height:5px;border-radius:50%;background:#7d3cff}
.bk-attcell .bk-latedot{position:absolute;bottom:2px;right:2px;width:5px;height:5px;border-radius:50%;background:#ffd24a}
.bk-attedit{margin-top:14px;border:1px solid var(--accent);border-radius:11px;padding:13px 15px;background:#f7fafe}
.bk-attedit2{margin-top:16px;border:1px solid var(--line);border-radius:15px;background:#fff;box-shadow:0 8px 26px rgba(11,37,69,.09);overflow:hidden}
.bk-ae-head{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--line);background:linear-gradient(135deg,#f4f8fe,#fff)}
.bk-ae-who{display:flex;align-items:center;gap:11px;min-width:0}
.bk-ae-avatar{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:14px;flex-shrink:0;box-shadow:0 2px 6px rgba(11,37,69,.18)}
.bk-ae-id{display:flex;flex-direction:column;min-width:0}
.bk-ae-id b{font-size:15.5px;color:var(--ink);line-height:1.25}
.bk-ae-id span{font-size:12px;color:var(--muted)}
.bk-ae-statuspill{margin-left:auto;font-size:12px;font-weight:700;padding:5px 13px;border-radius:20px;white-space:nowrap}
.bk-ae-close{flex-shrink:0}
.bk-ae-section{padding:14px 16px;border-bottom:1px solid #eef2f7}
.bk-ae-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin-bottom:10px}
.bk-ae-label em{font-style:normal;text-transform:none;letter-spacing:0;font-weight:500;color:var(--muted)}
.bk-ae-seg{display:flex;gap:8px;flex-wrap:wrap}
.bk-ae-segbtn{flex:1;min-width:88px;border:1.5px solid var(--line);background:#fff;color:var(--ink2);border-radius:10px;padding:11px 12px;font-size:13px;font-weight:600;cursor:pointer;transition:all .14s}
.bk-ae-segbtn:hover{border-color:#b9cbe6}
.bk-ae-segbtn.on{box-shadow:0 1px 4px rgba(11,37,69,.1)}
.bk-ae-segbtn.present.on{background:#e7f3ec;border-color:#2f8f5b;color:#1f6f43}
.bk-ae-segbtn.half.on{background:#fdf2d8;border-color:#d98c1f;color:#9a6510}
.bk-ae-segbtn.wfh.on{background:#e8f0fe;border-color:#1f6feb;color:#1c5fc4}
.bk-ae-segbtn.absent.on{background:#fbe3dc;border-color:#c0492f;color:#b03a21}
.bk-ae-segbtn.tag.on{background:#eef2f7;border-color:#7d93ad;color:#33506f}
.bk-ae-grid{display:grid;grid-template-columns:1fr 1fr 116px;gap:12px;padding:14px 16px;border-bottom:1px solid #eef2f7}
.bk-ae-tile{border:1px solid var(--line);border-radius:11px;padding:11px 12px;background:#f8fbff;display:flex;flex-direction:column;gap:9px}
.bk-ae-tilehd{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--ink2)}
.bk-ae-tilehd svg{color:var(--muted)}
.bk-ae-flag{font-size:11.5px;font-weight:600}
.bk-ae-flag.ok{color:#1f6f43}.bk-ae-flag.late,.bk-ae-flag.early{color:#b03a21}.bk-ae-flag.none{color:var(--muted)}
.bk-ae-hours{background:#fff;align-items:center;justify-content:center;text-align:center;gap:3px}
.bk-ae-hours b{font-size:24px;font-family:var(--serif);font-weight:600;color:var(--ink);line-height:1}
.bk-ae-hours b small{font-size:13px;font-weight:600;color:var(--muted)}
.bk-ae-hours span{font-size:11px;color:var(--muted)}
.bk-ae-foot{display:flex;align-items:center;gap:12px;padding:12px 16px}
.bk-ae-meta{font-size:11.5px;color:var(--muted)}
.bk-ae-clear{margin-left:auto;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;color:#b03a21;border-radius:9px;padding:8px 13px;font-size:12.5px;font-weight:600;cursor:pointer;transition:all .14s}
.bk-ae-clear:hover{background:#fbe9e4;border-color:#e3b3a6}
.bk-ae-note{padding:12px 16px;font-size:12px;color:var(--ink2);font-style:italic;border-bottom:1px solid #eef2f7}
@media(max-width:680px){.bk-ae-grid{grid-template-columns:1fr 1fr}.bk-ae-hours{grid-column:1 / -1;flex-direction:row;justify-content:space-between}.bk-ae-segbtn{flex:1 1 40%;min-width:0}}
@media(max-width:600px){.bk-ae-foot{flex-wrap:wrap}.bk-ae-clear{margin-left:0;width:100%;justify-content:center}}
.bk-attedit-head .bk-icon-btn{margin-left:auto}
.bk-attedit-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:9px}
.bk-attbtn{border:1px solid var(--line);background:#fff;color:var(--ink2);border-radius:8px;padding:7px 13px;font-size:12.5px;font-weight:600;cursor:pointer;transition:all .14s}
.bk-attbtn:hover{border-color:var(--accent)}
.bk-attbtn.present.on{background:#2f8f5b;color:#fff;border-color:#2f8f5b}
.bk-attbtn.half.on{background:#d98c1f;color:#fff;border-color:#d98c1f}
.bk-attbtn.wfh.on{background:#1f6feb;color:#fff;border-color:#1f6feb}
.bk-attbtn.absent.on{background:#c0392f;color:#fff;border-color:#c0392f}
.bk-attbtn.tag.on{background:#7d3cff;color:#fff;border-color:#7d3cff}
.bk-attmeta{font-size:11.5px;color:var(--muted)}
.bk-attrange{display:flex;gap:10px;flex-wrap:wrap}
.bk-timeinput{border:1px solid var(--line);background:#fff;border-radius:7px;padding:5px 7px;font-family:var(--mono);font-size:12px;width:104px}
.bk-timefield{display:inline-flex;align-items:center;gap:3px}
.bk-timefield select{border:1px solid var(--line);background:#fff;border-radius:7px;padding:6px 5px;font-family:var(--mono);font-size:12.5px;cursor:pointer;color:var(--ink)}
.bk-timefield select:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.12)}
.bk-timefield b{color:var(--muted);font-weight:700}
.bk-checkin{display:flex;flex-direction:column}
.bk-checkin-main{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.bk-checkin-state{flex:1;min-width:200px}
.bk-checkin-big{font-size:18px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:9px}
.bk-checkin-sub{font-size:13px;color:var(--ink2);margin-top:3px}
.bk-late{font-size:11px;background:#fbe7cf;color:#9a6510;border-radius:5px;padding:2px 7px;font-weight:700}
.bk-bigcheck{font-size:15px;padding:13px 26px;background:#2f8f5b}
.bk-bigcheck.locked{background:#b9881f;box-shadow:none}
.bk-bigcheck.locked:hover{background:#a3771a}
.bk-gate{text-align:center;padding:42px 28px;max-width:540px;margin:14px auto}
.bk-gate-icon{width:62px;height:62px;border-radius:50%;background:var(--brand-soft);color:var(--accent2);display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
.bk-gate h3{margin:0 0 8px;font-size:20px;color:var(--ink)}
.bk-gate p{color:var(--ink2);font-size:13.5px;line-height:1.6;max-width:430px;margin:0 auto 18px}
.bk-gate-acts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;align-items:center}
.bk-gate-note{font-size:12px;color:var(--muted);margin-top:18px}
.bk-gate-rich{padding:0;overflow:hidden;max-width:560px}
.bk-gate-rich h3{color:#1f6f43}
.bk-gate-hero{background:linear-gradient(135deg,#2f8f5b,#1f6f43);height:76px;display:flex;justify-content:center;align-items:flex-end}
.bk-gate-badge{width:82px;height:82px;border-radius:50%;background:#fff;color:#2f8f5b;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(31,111,67,.26);transform:translateY(41px)}
.bk-gate-body{padding:54px 34px 34px}
.bk-gate-greet{font-size:12.5px;font-weight:700;color:#2f8f5b;text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px}
.bk-gate-meta{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:2px 0 22px}
.bk-gate-chip{display:inline-flex;align-items:center;gap:6px;background:#e7f6ec;color:#1f6f43;font-weight:600;font-size:12.5px;padding:6px 12px;border-radius:20px}
.bk-gate-cta{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#2f8f5b,#1f6f43);color:#fff;border:none;border-radius:12px;padding:13px 28px;font-family:var(--sans);font-weight:700;font-size:15px;cursor:pointer;box-shadow:0 6px 18px rgba(47,143,91,.34);transition:transform .12s,box-shadow .12s}
.bk-gate-cta:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 10px 26px rgba(47,143,91,.42)}
.bk-gate-cta:disabled{opacity:.6;cursor:default;box-shadow:none}
.bk-payhead{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:4px}
.bk-payhero{padding:0;overflow:hidden}
.bk-payhero-main{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:20px 22px;background:var(--brand-soft)}
.bk-payhero-tot{display:flex;flex-direction:column;gap:2px}
.bk-payhero-tot span{font-size:12px;color:var(--ink2);font-weight:600;text-transform:uppercase;letter-spacing:.4px}
.bk-payhero-tot b{font-size:30px;color:var(--ink);line-height:1.1;font-weight:700}
.bk-payhero-tot em{font-style:normal;font-size:12.5px;color:var(--muted)}
.bk-payhero-figs{display:flex;gap:30px;flex-wrap:wrap;padding:14px 22px}
.bk-payhero-figs>div{display:flex;flex-direction:column;gap:1px}
.bk-payhero-figs span{font-size:11px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.3px}
.bk-payhero-figs b{font-size:16px;color:var(--ink)}
.bk-reftag{display:inline-block;margin-left:7px;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:#8a6d1f;background:#fdf2d6;border:1px solid #f0dca0;border-radius:5px;padding:1px 6px;vertical-align:middle}
.bk-exitag{display:inline-block;margin-left:7px;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:#8a3b2c;background:#fbe9e4;border:1px solid #e6ccc4;border-radius:5px;padding:1px 6px;vertical-align:middle}
.bk-paydone{display:inline-flex;align-items:center;gap:7px;color:#1f6f43;font-weight:700;font-size:14px;background:#2f8f5b1f;padding:9px 18px;border-radius:9px}
.bk-empcell-av{display:flex;align-items:center;gap:10px}
.bk-avatar.xs{width:30px;height:30px;font-size:11px;border-radius:8px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700}
.bk-paytabs{max-width:320px;margin-bottom:16px}
.bk-sliplist{display:flex;flex-direction:column;gap:10px;margin-top:6px}
.bk-sliprow{display:flex;align-items:center;gap:18px;flex-wrap:wrap;background:#f6faff;border:1px solid var(--line);border-radius:11px;padding:12px 16px}
.bk-slipmon{display:flex;flex-direction:column;gap:4px;min-width:120px}
.bk-slipmon b{font-size:14px;color:var(--ink)}
.bk-slipfigs{display:flex;gap:24px;flex-wrap:wrap;flex:1}
.bk-slipfigs span{display:flex;flex-direction:column;font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.3px}
.bk-slipfigs b{font-size:14px;color:var(--ink);text-transform:none;letter-spacing:0;margin-top:2px}
.bk-slipdl{width:auto!important;padding:9px 18px!important;flex-shrink:0}
.bk-slipwait{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--muted);background:#eef2f7;border:1px solid var(--line);border-radius:8px;padding:8px 12px;white-space:nowrap}
.bk-slipbtns{display:flex;gap:6px;align-items:center;justify-content:center}
.bk-modal-scrim{position:fixed;inset:0;background:rgba(11,37,69,.55);display:flex;align-items:center;justify-content:center;z-index:1000;padding:24px}
.bk-modal{background:#fff;border-radius:14px;width:min(820px,96vw);max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.3)}
.bk-modal.bk-modal-sm{width:min(480px,96vw)}
.bk-modal.bk-modal-md{width:min(680px,96vw)}
.bk-modal.bk-modal-assign{width:min(540px,96vw)}
.bk-modal-assign .bk-modalform{padding:18px 20px;background:#fff}
.bk-assignform-modal .bk-form-grid{grid-template-columns:1fr 1fr;gap:12px}
.bk-assignform-modal .bk-deliv-field{grid-column:1 / -1}
.bk-assignform-modal .bk-refnote{margin-top:12px}
.bk-assignform-modal .bk-submit{width:100%;margin-top:16px;justify-content:center}
@media(max-width:520px){.bk-assignform-modal .bk-form-grid{grid-template-columns:1fr}}
.bk-refnote{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:4px}
@media(max-width:640px){.bk-refnote{grid-template-columns:1fr}}
.bk-bucket-emp{margin:10px 0 12px}
.bk-panel-head-r{display:flex;align-items:center;gap:10px}
.bk-addbtn{width:auto;padding:8px 15px;font-size:13px}
.bk-toasts{position:fixed;right:18px;bottom:18px;z-index:120;display:flex;flex-direction:column;gap:9px;pointer-events:none}
.bk-toast{display:flex;align-items:center;gap:8px;background:#1f7a46;color:#fff;font-size:13px;font-weight:600;padding:11px 16px;border-radius:11px;box-shadow:0 10px 30px rgba(20,60,40,.28);animation:bk-toastin .26s ease}
.bk-toast svg{flex-shrink:0}
@keyframes bk-toastin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.bk-quote{display:flex;align-items:center;gap:10px;background:linear-gradient(100deg,#eaf2ff,#f3f7ff);border:1px solid #cfe0fb;border-left:4px solid var(--accent);border-radius:11px;padding:10px 15px;margin-bottom:16px}
.bk-quote-hero{font-family:Georgia,'Iowan Old Style','Times New Roman',serif;font-style:italic;font-size:16.5px;line-height:1.4;font-weight:500;color:#234a86;margin:8px 0 12px;max-width:720px;background:linear-gradient(100deg,#e7f0ff,#f1f6ff);border:1px solid #cfe0fb;border-left:4px solid var(--accent);border-radius:11px;padding:11px 17px;position:relative}
.bk-quote-hero::before{content:"“";font-size:24px;line-height:0;color:var(--accent);opacity:.55;margin-right:2px;vertical-align:-6px}
.bk-quote-hero::after{content:"”";font-size:24px;line-height:0;color:var(--accent);opacity:.55;margin-left:2px;vertical-align:-9px}
.bk-quote-hero.off{color:#1f7a52;background:linear-gradient(100deg,#e6f6ec,#f0fbf4);border-color:#bfe6cd;border-left-color:#2f8f5b}
.bk-quote-hero.off::before,.bk-quote-hero.off::after{color:#2f8f5b}
@media(max-width:560px){.bk-quote-hero{font-size:14.5px;padding:10px 14px}}
.bk-quote-ic{color:var(--accent);flex-shrink:0}
.bk-quote-text{font-size:13.5px;font-weight:600;color:#234a86;line-height:1.35;flex:1}
.bk-quote-tag{flex-shrink:0;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:var(--accent);background:#dfeaff;border-radius:6px;padding:3px 8px}
@media(max-width:560px){.bk-quote-tag{display:none}}
.bk-otcard{border-left:4px solid #0b7a8c}
.bk-otactions{display:flex;flex-direction:column;align-items:stretch;gap:7px}
.bk-otsecondary{white-space:nowrap}
.bk-otadmin{margin-bottom:18px}
.bk-otadmin-list{display:flex;flex-direction:column;gap:8px}
.bk-otadmin-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#f4fbfd;border:1px solid #cfeaf0;border-radius:10px;padding:9px 14px}
.bk-otadmin-name{display:flex;flex-direction:column;min-width:150px}
.bk-otadmin-name b{font-size:13.5px;color:var(--ink)}
.bk-otadmin-name small{font-size:11px;font-weight:600}
.bk-otadmin-time{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--ink2);flex:1}
.bk-otadmin-state{font-size:11px;font-weight:700;border-radius:7px;padding:3px 10px}
.bk-otadmin-state.live{color:#0b7a8c;background:#d6f0f5}
.bk-otadmin-state.done{color:var(--muted);background:#eef2f7}
.bk-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid var(--line)}
.bk-modal-head b{font-size:14px;color:var(--ink)}
.bk-modal-acts{display:flex;align-items:center;gap:8px}
.bk-modal-body{flex:1;overflow:auto;background:#eef2f7;padding:0}
.bk-slipframe{width:100%;height:78vh;border:none;background:#fff;display:block}
.bk-usermodal{width:min(780px,96vw)}
.bk-modalform{padding:18px 22px;background:#fff}
.bk-fsec{font-size:11px;font-weight:700;letter-spacing:.5px;color:var(--accent2);text-transform:uppercase;margin:18px 0 10px;padding-bottom:6px;border-bottom:1px solid var(--line2)}
.bk-fsec:first-child{margin-top:0}
.bk-modal-foot{display:flex;justify-content:flex-end;gap:10px;padding:13px 18px;border-top:1px solid var(--line);background:#fafbfc}
.bk-cmodal .bk-modal-body{background:#fff}
.bk-cm-head{display:flex;align-items:center;gap:8px}
.bk-cm-head svg{color:#2f8f5b}
.bk-cm-task{display:flex;align-items:center;gap:12px;background:#f6faf7;border:1px solid #d6e8dc;border-radius:11px;padding:12px 14px;margin-bottom:16px}
.bk-cm-task-ic{flex-shrink:0;width:38px;height:38px;border-radius:10px;background:#fff;border:1px solid #cfe6d7;display:flex;align-items:center;justify-content:center;color:#2f8f5b}
.bk-cm-task-id{display:flex;flex-direction:column;min-width:0}
.bk-cm-task-id b{font-size:14.5px;color:var(--ink);line-height:1.3}
.bk-cm-task-id span{font-size:12px;color:var(--muted)}
.bk-cm-field{margin-bottom:0}
.bk-cm-field>span em{font-style:normal;color:#b03a21;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-left:6px}
.bk-cm-input{display:flex;align-items:center;gap:9px;border:1px solid var(--line);background:#fff;border-radius:10px;padding:0 12px;transition:all .14s}
.bk-cm-input svg{color:var(--muted);flex-shrink:0}
.bk-cm-input input{flex:1;border:none;background:none;padding:11px 0;font-family:var(--sans);font-size:13.5px;color:var(--ink)}
.bk-cm-input input:focus{outline:none}
.bk-cm-input:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-cm-input.filled{border-color:#bfe0cb}
.bk-cm-input.filled svg{color:#2f8f5b}
.bk-cm-input.err{border-color:#e0a99c;background:#fdf5f3}
.bk-cm-input.err svg{color:#c0392f}
/* employee report — completed-task picker cards */
.bk-rep-list{display:flex;flex-direction:column;gap:9px}
.bk-repcard{display:flex;align-items:flex-start;gap:13px;border:1px solid var(--line);border-radius:12px;padding:13px 15px;background:#fff;transition:all .14s}
.bk-repcard:hover{border-color:#cfdef2}
.bk-repcard.on{border-color:#bcd6fb;background:#f8fbff}
.bk-repcard.need{border-color:#e8c79c;background:#fffaf2}
.bk-repcard-chk{width:20px;height:20px;margin-top:3px;accent-color:var(--accent);cursor:pointer;flex-shrink:0}
.bk-repcard-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:9px}
.bk-repcard-id{cursor:pointer}
.bk-repcard-id b{font-size:14.5px;color:var(--ink);font-weight:600}
.bk-repcard-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12px;color:var(--muted);margin-top:2px}
.bk-repcard-del{color:var(--ink2);font-weight:600}
.bk-repcard-link{display:flex;align-items:center;gap:8px}
.bk-repcard-link .bk-cm-input{flex:1;min-width:0}
.bk-repcard-flag{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;color:#b06a12}
.bk-repcard-flag svg{flex-shrink:0}
.bk-cm-hint{font-size:12px;color:var(--muted);margin:10px 0 0;line-height:1.5}
.bk-cm-go{width:auto!important;padding:10px 20px!important;background:#2f8f5b!important;box-shadow:0 6px 16px rgba(47,143,91,.26)!important}
/* daily report — completed task cards */
.bk-donelist{display:flex;flex-direction:column;gap:8px}
.bk-donecard{display:flex;align-items:center;gap:12px;border:1px solid var(--line);border-radius:11px;padding:11px 14px;background:#fff;transition:all .14s}
.bk-donecard:hover{border-color:#cfdef2;box-shadow:0 3px 11px rgba(11,37,69,.06)}
.bk-donecard-ic{flex-shrink:0;width:34px;height:34px;border-radius:9px;background:#e7f3ec;color:#2f8f5b;display:flex;align-items:center;justify-content:center}
.bk-donecard-main{flex:1;min-width:0}
.bk-donecard-title{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--ink)}
.bk-donecard-title b{font-weight:600}
.bk-donecard-meta{display:flex;flex-wrap:wrap;gap:5px;font-size:12px;color:var(--muted);margin-top:2px}
.bk-dc-emp{font-weight:700;color:var(--ink2)}
.bk-donecard-meta em{font-style:normal;font-weight:600}
.bk-donecard-link{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;font-size:12.5px;font-weight:600;color:var(--accent2);background:var(--brand-soft);border:1px solid #cfe0fb;border-radius:8px;padding:7px 12px;text-decoration:none;transition:all .14s}
.bk-donecard-link:hover{background:#dbeafe}
.bk-donecard-nolink{flex-shrink:0;font-size:11.5px;color:var(--muted);font-style:italic}
@media(max-width:600px){.bk-donecard{flex-wrap:wrap}.bk-donecard-link,.bk-donecard-nolink{margin-left:46px}}
.bk-pinrow{display:flex;gap:6px;align-items:center}
.bk-pinrow input{flex:1;min-width:0}
.bk-countrow{display:flex;flex-direction:column;gap:10px;margin-bottom:4px}
.bk-countrow .bk-switchrow{margin:0}
.bk-monthnav{display:flex;align-items:center;gap:14px}
.bk-monthnav b{font-size:18px;color:var(--ink);min-width:104px;text-align:center}
.bk-paypill{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:5px 13px;border-radius:20px;border:1px solid var(--line)}
.bk-paypill.draft{background:#eef2f7;color:#6b829c}
.bk-paypill.approved{background:#e7f0fd;color:var(--accent2);border-color:#bcd6fb}
.bk-paypill.paid{background:#e7f3ec;color:#1f6f43;border-color:#bfe0cb}
.bk-paycta{text-align:center;padding:42px 28px;max-width:560px;margin:14px auto}
.bk-paycta h3{margin:0 0 8px;font-size:20px}
.bk-paycta p{color:var(--ink2);font-size:13.5px;line-height:1.6;max-width:440px;margin:0 auto 20px}
.bk-payacts{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.bk-paytable input{font-family:var(--sans)}
.bk-payinput{width:104px;text-align:right;padding:7px 9px;border:1px solid var(--line);border-radius:8px;font-weight:600;font-size:13px;color:var(--ink)}
.bk-payinput:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-paynote{width:100%;min-width:140px;padding:7px 9px;border:1px solid var(--line);border-radius:8px;font-size:12.5px;color:var(--ink2)}
.bk-paynote:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-paydate{padding:6px 8px;border:1px solid var(--line);border-radius:8px;font-size:12.5px;color:var(--ink2)}
.bk-empcell2{display:flex;flex-direction:column}
.bk-empcell2 b{font-size:13px;color:var(--ink)}
.bk-empcell2 span{font-size:11px;color:var(--muted)}
.bk-paidtoggle{width:26px;height:26px;border-radius:7px;border:1.5px solid var(--line);background:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;color:#fff;transition:all .14s}
.bk-paidtoggle.on{background:#2f8f5b;border-color:#2f8f5b}
.bk-paidtoggle:hover{border-color:#2f8f5b}
.bk-paytable tfoot td{border-top:2px solid var(--line);font-size:13.5px;padding-top:11px}
.bk-paysteps{display:flex;align-items:center;gap:0;margin:4px 0 18px}
.bk-paystep{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:7px 16px;border-radius:20px;background:#eef2f7;color:#9fb0c4}
.bk-paystep.done{background:#e7f3ec;color:#1f6f43}
.bk-paystep.cur{background:var(--brand-grad);color:#fff}
.bk-payline{width:34px;height:2px;background:var(--line)}
.bk-payline.done{background:#bfe0cb}
.bk-paybtns{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.bk-payrun-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 20px}
.bk-payrun-head .bk-paysteps{margin:0}
.bk-payrun-headact{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.bk-paykpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px}
.bk-paykpi{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:15px 17px;display:flex;flex-direction:column;gap:3px}
.bk-paykpi span{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.4px;color:var(--muted)}
.bk-paykpi b{font-size:23px;color:var(--ink);line-height:1.15;font-weight:700}
.bk-paykpi em{font-style:normal;font-size:11.5px;color:var(--muted)}
.bk-paykpi.hl{background:linear-gradient(160deg,var(--brand-soft),#fff);border-color:#bcd6fb}
.bk-paykpi.hl b{color:var(--accent2)}
.bk-payprog{height:6px;border-radius:4px;background:#eef2f7;overflow:hidden;margin-top:7px}
.bk-payprog i{display:block;height:100%;background:#2f8f5b;border-radius:4px;transition:width .3s}
.bk-payrow-paid>td{background:#f4fbf6}
.bk-payrow-ref>td{background:#fffdf4}
.bk-paidtoggle:disabled{opacity:.4;cursor:not-allowed;border-style:dashed}
.bk-paidtoggle:disabled:hover{border-color:var(--line)}
.bk-paydate:disabled{opacity:.5;cursor:not-allowed;background:#f6f8fb}
.bk-payfoot{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--line2)}
.bk-muted{color:var(--muted)}
.bk-paystrong{font-size:14px;font-weight:700;color:var(--ink)}
.bk-paysub{font-size:11px;color:var(--muted);margin-top:2px}
.bk-paysub em{font-style:normal}
.bk-paytable .bk-paydate{margin-top:6px;display:block}
.bk-extag{display:inline-block;margin-left:7px;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:#7a4a4a;background:#fbe9e9;border:1px solid #f0caca;border-radius:5px;padding:1px 6px;vertical-align:middle}
.bk-payrow-ex>td{background:#fafbfc}
.bk-payrow-ex .bk-empcell2 b{color:var(--muted)}
.bk-exreason{width:100%;padding:8px 11px;border:1px dashed #d6dde6;border-radius:8px;font-size:12.5px;font-family:var(--sans);background:#fff;color:var(--ink2)}
.bk-exreason:focus{outline:none;border-color:var(--accent);border-style:solid;box-shadow:0 0 0 3px rgba(31,111,235,.12)}
.bk-exreason:disabled{opacity:.6}
.bk-icon-btn.bk-exclude:hover{color:#b03a21;border-color:#e7b7ab}
.bk-markpaid{display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border:1px solid #bcd6fb;background:var(--brand-soft);color:var(--accent2);font-family:var(--sans);font-size:12px;font-weight:600;border-radius:8px;cursor:pointer;transition:.14s}
.bk-markpaid:hover{background:var(--accent);color:#fff;border-color:var(--accent)}
.bk-paidset{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}
.bk-paidpill{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;color:#1f6f43;background:#e7f3ec;border:1px solid #bfe0cb;border-radius:7px;padding:4px 9px}
.bk-paidon{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--muted)}
.bk-paidon input{padding:5px 7px;border:1px solid var(--line);border-radius:7px;font-family:var(--sans);font-size:12px;color:var(--ink)}
.bk-undopaid{background:none;border:none;color:var(--muted);font-size:11px;cursor:pointer;text-decoration:underline;font-family:var(--sans);padding:0}
.bk-undopaid:hover{color:#b03a21}
.bk-paywait{font-size:11.5px;color:var(--muted);font-style:italic}
.bk-exbtn{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border:1px solid var(--line);background:#fff;color:var(--ink2);font-family:var(--sans);font-size:11.5px;font-weight:600;border-radius:8px;cursor:pointer;transition:.14s}
.bk-exbtn.is-disabled,.bk-exbtn:disabled{opacity:.4;cursor:not-allowed}
.bk-exbtn:hover{border-color:#e7b7ab;color:#b03a21;background:#fdf5f3}
.bk-login-btn:disabled,.bk-login-btn.bk-slipdl:disabled{opacity:.45;cursor:not-allowed;filter:grayscale(.3)}
.bk-note-warn{background:#fff7e6;border:1px solid #f0dca0;color:#7a5a12;border-radius:9px;padding:9px 12px}
.bk-linkcell{display:flex;align-items:center;gap:7px}
.bk-linkinput{flex:1;min-width:0;padding:7px 10px;border:1px solid var(--line);border-radius:8px;font-family:var(--sans);font-size:12.5px;color:var(--ink)}
.bk-linkinput:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-linkinput.err{border-color:#e0a99c;background:#fdf5f3}
.bk-linkopen{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;border:1px solid var(--line);color:var(--accent2);background:#fff;flex-shrink:0}
.bk-linkopen:hover{background:var(--brand-soft)}
.bk-reporttable tr.bk-needlink>td{background:#fdf6f4}
.bk-reporttable td{vertical-align:middle}
@media(max-width:900px){.bk-paykpis{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.bk-paykpis{grid-template-columns:1fr}}
.bk-minibtn.bk-danger{color:#c0392f;border-color:#f0d2cc}
.bk-minibtn.bk-danger:hover{background:#fdf0ed;border-color:#c0392f}
.bk-bigcheck.out{background:var(--brand-grad)}
.bk-checkin-rest{font-size:14px;color:var(--ink2);padding:6px 0}
.bk-checkin-tick{color:#2f8f5b}
.bk-attsummary{display:flex;flex-wrap:wrap;gap:10px}
.bk-attsummary>div{flex:1;min-width:104px;background:#f7fafe;border:1px solid var(--line);border-radius:9px;padding:10px 12px}
.bk-attsummary>div span{display:block;font-size:11px;color:var(--muted);margin-bottom:3px}
.bk-attsummary>div b{font-size:17px;color:var(--ink)}
.bk-livetimer{font-family:var(--mono);font-weight:700;color:var(--accent2)}
.bk-livebig{font-family:var(--mono);font-weight:800;color:#1f6feb}
.bk-checkin-home{margin:0 0 16px}
.bk-missbanner{display:flex;align-items:center;gap:11px;background:#fdf4e7;border:1px solid #f0d2a0;color:#8a5a16;border-radius:11px;padding:12px 16px;margin:0 0 16px;font-size:13.5px}
.bk-missbanner b{color:#6e4710}
.bk-missbanner button{margin-left:auto;background:#d98c1f;color:#fff;border:none;border-radius:8px;padding:8px 15px;font-weight:600;font-size:12.5px;cursor:pointer;white-space:nowrap}
.bk-missbanner button:hover{background:#c47d16}
.bk-fixpanel{border:1px solid #f0d2a0}
.bk-fixrow{display:flex;align-items:center;gap:11px;flex-wrap:wrap;padding:9px 0;border-bottom:1px solid var(--line)}
.bk-fixrow:last-child{border-bottom:none}
.bk-fixday{min-width:150px}.bk-fixday b{display:block;font-size:13px}.bk-fixday span{font-size:11px;color:var(--muted)}
.bk-fixnote{flex:1;min-width:180px;border:1px solid var(--line);border-radius:8px;padding:8px 11px;font-family:var(--sans);font-size:13px}
.bk-fixrow .bk-login-btn{padding:8px 18px}
.bk-fixrow .bk-login-btn:disabled{opacity:.45;cursor:not-allowed}
.bk-missx{color:#c0392f;font-weight:700}
.bk-missdot{position:absolute;bottom:2px;left:2px;width:5px;height:5px;border-radius:50%;background:#ff8c1a;box-shadow:0 0 0 1px #fff}
.bk-timeline{padding:4px 2px}
.bk-tlaxis,.bk-tlrow{display:flex;align-items:center;gap:10px;min-height:30px}
.bk-tlaxis{height:22px;margin-bottom:4px}
.bk-tldate{width:62px;flex-shrink:0;font-size:11.5px;color:var(--ink2);font-family:var(--mono)}
.bk-tltrack{position:relative;flex:1;height:24px;background:#f4f7fb;border-radius:6px}
.bk-tlaxis .bk-tltrack{background:none;height:14px}
.bk-tltick{position:absolute;top:0;transform:translateX(-50%);font-size:9.5px;color:var(--muted)}
.bk-tlband{position:absolute;top:3px;bottom:3px;background:#e3ebf5;border-radius:4px}
.bk-tlbar{position:absolute;top:4px;bottom:4px;border-radius:4px;min-width:3px}
.bk-tlbar.miss{background:repeating-linear-gradient(45deg,#f6c5b8,#f6c5b8 4px,#fbe2da 4px,#fbe2da 8px);border:1px dashed #c0392f;border-right-width:3px}
.bk-tlbar.open{opacity:.85;box-shadow:0 0 0 2px rgba(31,111,235,.18)}
.bk-tllate{position:absolute;left:0;top:0;bottom:0;width:3px;background:#d98c1f;border-radius:3px 0 0 3px}
.bk-tlabsent{position:absolute;left:8px;top:50%;transform:translateY(-50%);font-size:10.5px;color:var(--muted)}
.bk-tlmeta{width:108px;flex-shrink:0;font-family:var(--mono);font-size:11px;color:var(--ink2);text-align:right;display:flex;gap:4px;justify-content:flex-end;align-items:center}
.bk-tlmeta span{color:var(--muted)}
.bk-tllegend{display:flex;align-items:center;gap:7px;margin-top:12px;font-size:11px;color:var(--muted);flex-wrap:wrap}
.bk-tllegend i{width:11px;height:11px;border-radius:3px;display:inline-block;margin-left:8px}
.bk-tllegend i.band{background:#e3ebf5}
.bk-repcontrols{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;margin:6px 0 14px}
.bk-repcontrols .bk-field{min-width:140px}
.bk-reptools{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;border-top:1px solid var(--line);padding-top:12px;margin-bottom:6px}
.bk-repnote{font-size:12.5px;color:var(--muted)}
.bk-repbtns{display:flex;gap:8px}
.bk-expbtn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;color:var(--ink2);border-radius:8px;padding:8px 13px;font-size:12.5px;font-weight:600;cursor:pointer;transition:all .14s}
.bk-expbtn:hover:not(:disabled){border-color:var(--accent);color:var(--accent2)}
.bk-expbtn:disabled{opacity:.45;cursor:not-allowed}
.bk-repchart{margin:8px 0 14px}
.bk-reppresets{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 14px}
.bk-reppresets span{font-size:12px;color:var(--muted);margin-right:2px}
.bk-presetbtn{border:1px solid var(--line);background:#fff;color:var(--ink2);border-radius:20px;padding:6px 13px;font-size:12px;font-weight:600;cursor:pointer;transition:all .14s}
.bk-presetbtn:hover{border-color:var(--accent);color:var(--accent2);background:#f3f8ff}
.bk-repkpis{margin:4px 0 16px}
.bk-repchart-title{font-size:12.5px;font-weight:700;color:var(--ink2);margin:0 0 6px}
.bk-missflag{display:inline-flex;align-items:center;gap:2px;font-size:10.5px;font-weight:700;color:#c47d16;background:#fdf2e2;border:1px solid #f0d2a0;border-radius:5px;padding:1px 5px;vertical-align:middle;cursor:help}
.bk-printhead{display:none}
@media print {
  body * { visibility: hidden !important; }
  .bk-report-print, .bk-report-print * { visibility: visible !important; }
  .bk-report-print { position: absolute; left: 0; top: 0; width: 100%; padding: 10px; }
  .bk-printhead { display: flex !important; flex-direction: column; gap: 2px; font-size: 18px; margin-bottom: 14px; }
  .bk-printhead span { font-size: 12px; color: #555; }
}
.bk-dept{font-size:12px;font-weight:500}

/* watchlist */
.bk-watch{list-style:none;margin:0;padding:0}
.bk-watch li{display:flex;justify-content:space-between;align-items:center;padding:11px 2px;border-bottom:1px solid var(--line2);font-size:13px}
.bk-watch li:last-child{border:none}.bk-watch span{color:var(--muted)}.bk-watch b{font-family:var(--mono);font-size:13px;color:var(--ink)}

/* recommendation banner */
.bk-reco{display:flex;align-items:center;gap:18px;padding:20px 24px;border-radius:15px;margin-bottom:18px;border:1px solid}
.bk-reco.safe{background:linear-gradient(100deg,#e7f3ec,#f3faf5);border-color:#bfe0cb;color:#1f6f43}
.bk-reco.tight{background:linear-gradient(100deg,#fbf0db,#fdf8ee);border-color:#ecd7a8;color:#9a6510}
.bk-reco.hire{background:linear-gradient(100deg,#f8e3de,#fdf1ee);border-color:#e7bdb0;color:#b03a21}
.bk-reco-icon{flex-shrink:0}
.bk-reco-title{font-family:var(--serif);font-weight:600;font-size:19px;letter-spacing:-.2px}
.bk-reco-sub{font-size:13px;opacity:.85;margin-top:2px;color:var(--ink2)}
.bk-perfcall{display:flex;align-items:center;gap:15px;padding:16px 18px}
.bk-perfcall.lead{background:linear-gradient(100deg,#eef6f0,#f7fbf8);border:1px solid #cfe6d7}
.bk-perfcall.lag{background:linear-gradient(100deg,#fdf3ee,#fdf8f5);border:1px solid #f0d7c8}
.bk-perfcall.load{background:linear-gradient(100deg,#fdf6ec,#fdfaf4);border:1px solid #f0e2c4}
.bk-perfcall.load .bk-perfcall-ic{color:#b3791b}
.bk-perfcall.freecard{background:linear-gradient(100deg,#eef6f0,#f7fbf8);border:1px solid #cfe6d7}
.bk-perfcall.freecard .bk-perfcall-ic{color:#1f6f43}
.bk-perfcall-ic{flex-shrink:0;width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:#fff;box-shadow:0 2px 7px rgba(11,37,69,.1)}
.bk-perfcall.lead .bk-perfcall-ic{color:#1f6f43}
.bk-perfcall.lag .bk-perfcall-ic{color:#b03a21}
.bk-perfcall-lbl{font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);font-weight:600}
.bk-perfcall-name{font-family:var(--serif);font-weight:600;font-size:18px;color:var(--ink);margin-top:1px}
.bk-perfcall-sub{font-size:12.5px;color:var(--ink2);margin-top:2px}

/* fields */
.bk-field{display:block;margin-bottom:13px}
.bk-field span{display:block;font-size:12px;font-weight:600;color:var(--ink2);margin-bottom:5px}
.bk-field input,.bk-field select{width:100%;border:1px solid var(--line);background:#fff;font-family:var(--sans);font-size:13.5px;color:var(--ink);padding:9px 11px;border-radius:9px}
.bk-field input:focus,.bk-field select:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-field .bk-timefield{flex-wrap:nowrap}
.bk-field .bk-timefield select{width:auto;min-width:56px}
.bk-field textarea{width:100%;border:1px solid var(--line);background:#fff;font-family:var(--sans);font-size:13.5px;color:var(--ink);padding:10px 12px;border-radius:9px;resize:vertical;min-height:78px;line-height:1.5}
.bk-field textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-hint{display:block;font-size:11px;color:var(--muted);margin-top:4px;font-style:normal;font-family:var(--mono)}
.bk-sim-items{margin-top:6px}
.bk-sim-row{display:grid;grid-template-columns:1fr 80px 34px;gap:8px;margin-bottom:8px}
.bk-sim-row select,.bk-sim-row input{border:1px solid var(--line);background:#fff;padding:8px 10px;border-radius:8px;font-family:var(--sans);font-size:13px;width:100%}
.bk-plus{font-size:9.5px;background:#dbeafe;color:var(--accent2);padding:1px 6px;border-radius:10px;margin-left:6px;font-weight:700;letter-spacing:.04em}

/* top-bar user chip */
.bk-user{display:flex;align-items:center;gap:10px}
.bk-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(140deg,#3a8bff,#0b4ea2);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;font-family:var(--sans);letter-spacing:.02em}
.bk-user-meta{display:flex;flex-direction:column;line-height:1.2}
.bk-user-meta b{font-size:13.5px;color:var(--ink)}
.bk-user-meta span{font-size:11px;color:var(--muted)}
.bk-logout{border:1px solid var(--line);background:#fff;color:var(--muted);width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s}
.bk-logout:hover{background:#fdeae4;color:#c0392f;border-color:#f2c4b8}

/* login */
.bk-login-root{display:flex;min-height:100vh;font-family:var(--sans);background:var(--canvas);color:var(--ink)}
.bk-login-art{flex:1;background:linear-gradient(150deg,#0b2545,#0f3a6e 60%,#16539e);color:#eaf2fd;padding:56px 52px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.bk-login-glow{position:absolute;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(90,160,255,.4),transparent 65%);top:-160px;right:-140px;filter:blur(8px)}
.bk-login-brand{position:relative;z-index:1}
.bk-logo-lg{width:60px;height:60px;font-size:27px;border-radius:16px;margin-bottom:22px}
.bk-login-name{font-family:var(--serif);font-weight:600;font-size:40px;letter-spacing:-.5px;line-height:1.05}
.bk-login-tag{font-size:15px;color:#a8c6ec;margin-top:8px}
.bk-login-points{list-style:none;padding:0;margin:0;position:relative;z-index:1}
.bk-login-points li{display:flex;align-items:center;gap:11px;font-size:14.5px;color:#cfe1f7;padding:9px 0}
.bk-login-points svg{color:#6fb0ff;flex-shrink:0}
.bk-login-panel{width:480px;display:flex;align-items:center;justify-content:center;padding:32px}
@media(max-width:860px){.bk-login-art{display:none}.bk-login-panel{width:100%}}
.bk-login-card{width:100%;max-width:380px}
.bk-login-card h2{font-family:var(--serif);font-weight:600;font-size:28px;margin:0;color:var(--ink)}
.bk-login-sub{color:var(--muted);font-size:13.5px;margin:6px 0 22px}
.bk-seg{display:flex;gap:6px;background:#e8eef6;padding:5px;border-radius:11px;margin-bottom:20px}
.bk-seg button{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;border:none;background:none;font-family:var(--sans);font-size:13px;font-weight:600;color:var(--muted);padding:9px;border-radius:8px;cursor:pointer;transition:all .15s}
.bk-seg button.on{background:#fff;color:var(--accent2);box-shadow:0 1px 3px rgba(11,37,69,.12)}
.bk-login-err{background:#fdeae4;color:#c0392f;font-size:12.5px;font-weight:500;padding:9px 12px;border-radius:9px;margin-bottom:14px}
.bk-login-btn{width:100%;border:none;background:var(--brand-grad);color:#fff;font-family:var(--sans);font-size:14.5px;font-weight:600;padding:13px;border-radius:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;transition:all .15s;box-shadow:0 6px 18px rgba(31,111,235,.28)}
.bk-login-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
.bk-login-note{font-size:11px;color:var(--muted);line-height:1.5;margin:18px 0 0}

/* daily report */
.bk-daterow{display:flex;align-items:flex-end;gap:18px;margin-bottom:18px;flex-wrap:wrap}
.bk-field-inline{margin-bottom:0;min-width:180px}
.bk-datechips{display:flex;gap:7px;flex-wrap:wrap}
.bk-chip{border:1px solid var(--line);background:#fff;color:var(--ink2);font-family:var(--sans);font-size:12px;font-weight:500;padding:7px 12px;border-radius:20px;cursor:pointer;transition:all .14s}
.bk-chip:hover{border-color:var(--accent);color:var(--accent2)}
.bk-chip.on{background:var(--brand-grad);border-color:transparent;color:#fff}
.bk-empty{padding:28px;text-align:center;color:var(--muted);font-size:13px}
.bk-estat{font-size:11.5px;font-weight:600;padding:3px 9px;border-radius:16px}
.e-Completed{background:#e7f3ec;color:#1f6f43}.e-InProgress{background:#e6eefb;color:#1f5fb8}.e-Blocked{background:#fdeae4;color:#c0392f}
.bk-notes{color:var(--ink2);font-size:12.5px;max-width:240px}
.bk-people{display:flex;flex-direction:column;gap:7px}
.bk-person{display:flex;align-items:center;gap:9px;font-size:13.5px;padding:8px 11px;border-radius:9px}
.bk-person span{margin-left:auto;font-family:var(--mono);font-size:12px;background:rgba(255,255,255,.6);padding:1px 8px;border-radius:10px}
.bk-person em{margin-left:auto;font-style:normal;font-size:11.5px;color:var(--muted)}
.bk-person.done{background:#eef7f1;color:#1f6f43}.bk-person.done svg{color:#2f8f5b}
.bk-person.pend{background:#f6f8fb;color:var(--ink2)}.bk-person.pend svg{color:#9aa9bc}

/* my-day workspace */
.bk-hello{display:flex;align-items:center;justify-content:space-between;gap:16px;background:linear-gradient(110deg,#0b2545,#13539e);color:#fff;border-radius:15px;padding:22px 26px;margin-bottom:18px;flex-wrap:wrap}
.bk-hello-hi{font-family:var(--serif);font-weight:600;font-size:24px}
.bk-hello-sub{font-size:13.5px;color:#bcd4f2;margin-top:3px}
.bk-hello-badge{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;padding:9px 15px;border-radius:30px;white-space:nowrap}
.bk-hello-badge.done{background:rgba(120,220,160,.2);color:#aef0c6}
.bk-hello-badge.todo{background:rgba(255,255,255,.14);color:#dce9fa}
.bk-entryform{margin-bottom:18px}
.bk-form-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
.bk-form-grid2{display:grid;grid-template-columns:1fr 1fr;gap:13px;margin-bottom:4px}
.bk-field-full{grid-column:1 / -1}
@media(max-width:560px){.bk-form-grid2{grid-template-columns:1fr}}
@media(max-width:760px){.bk-form-grid{grid-template-columns:1fr 1fr}}
.bk-field-wide{grid-column:1 / -1}
.bk-submit{width:auto;margin-top:16px;padding:11px 22px}

/* dashboard mini cards + quick actions */
.bk-grid-people{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:18px}
@media(max-width:1100px){.bk-grid-people{grid-template-columns:1fr 1fr}}
.bk-mini{display:flex;align-items:center;gap:13px;padding:15px 17px;text-align:left;cursor:pointer;font-family:var(--sans)}
.bk-mini svg{color:var(--accent);flex-shrink:0}
.bk-mini b{font-family:var(--serif);font-weight:600;font-size:20px;display:block;line-height:1.1}
.bk-mini span{font-size:12px;color:var(--muted)}
.bk-clickable{transition:all .15s}.bk-clickable:hover{border-color:var(--accent);transform:translateY(-1px);box-shadow:0 6px 16px rgba(31,111,235,.12)}
.bk-quick{display:flex;gap:9px;flex-wrap:wrap}
.bk-quick button{display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.25);color:#fff;font-family:var(--sans);font-size:13px;font-weight:600;padding:9px 15px;border-radius:10px;cursor:pointer;transition:all .15s}
.bk-quick button:hover{background:rgba(255,255,255,.28)}

/* editable entry rows */
.bk-rownote{font-size:11.5px;color:var(--muted);margin-top:2px}
.bk-statussel{border:1px solid var(--line);border-radius:16px;padding:4px 10px;font-family:var(--sans);font-size:11.5px;font-weight:600;cursor:pointer;background:#fff}
.bk-typetag{display:inline-block;margin-left:7px;padding:2px 7px;border-radius:6px;background:#efe9fb;color:#6b3fc4;font-size:10.5px;font-weight:700;letter-spacing:.02em;vertical-align:middle}
.bk-multistatus{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.bk-todaytog{display:inline-flex;align-items:center;gap:5px;border:1px solid #c3d6f5;background:#eef4fd;color:#1f5fb8;font-family:var(--sans);font-size:11.5px;font-weight:600;padding:5px 11px;border-radius:16px;cursor:pointer;white-space:nowrap;transition:all .14s}
.bk-todaytog:hover{background:#e0ecfb;border-color:var(--accent)}
.bk-todaytog.on{background:#1f6f43;border-color:#1f6f43;color:#fff}
.bk-completebtn{border:1px solid var(--line);background:#fff;color:var(--ink2);font-family:var(--sans);font-size:11.5px;font-weight:600;padding:5px 10px;border-radius:16px;cursor:pointer;white-space:nowrap}
.bk-completebtn:hover{border-color:#1f6f43;color:#1f6f43}
.bk-statussel.s-Completed{background:#e7f3ec;color:#1f6f43;border-color:#bfe0cb}
.bk-statussel.s-InProgress{background:#e6eefb;color:#1f5fb8;border-color:#c3d6f5}
.bk-statussel.s-Blocked{background:#fdeae4;color:#c0392f;border-color:#f2c4b8}
.bk-linkcell{display:flex;align-items:center;gap:5px}
.bk-linkinput{border:1px solid var(--line);background:#fff;border-radius:8px;padding:6px 9px;font-family:var(--sans);font-size:12px;width:100%;min-width:120px;color:var(--accent2)}
.bk-linkinput:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.12)}
.bk-worklink{display:inline-flex;align-items:center;gap:5px;color:var(--accent);font-size:12.5px;font-weight:600;text-decoration:none;background:#eef4fd;padding:4px 10px;border-radius:8px}
.bk-worklink:hover{background:#dbeafe}
.bk-muted-dash{color:#c2d0e0}


/* users & roles */
.bk-rowsel{background:#eef4fd !important}
.bk-rolesel{border:1px solid var(--line);background:#fff;border-radius:8px;padding:6px 9px;font-family:var(--sans);font-size:12.5px;cursor:pointer}
.bk-rolesel.r-admin{background:#fdeae4;color:#c0392f;border-color:#f2c4b8;font-weight:600}
.bk-rolesel.r-manager{background:#fbf0db;color:#9a6510;border-color:#ecd7a8;font-weight:600}
.bk-rolesel.r-member{background:#eef4fd;color:#1f5fb8;border-color:#c3d6f5;font-weight:600}
.bk-pininput{border:1px solid var(--line);background:#fff;border-radius:8px;padding:6px 9px;font-family:var(--mono);font-size:12.5px;width:80px}
.bk-pinmask{font-family:var(--mono);letter-spacing:2px;color:var(--muted);user-select:none}
.bk-pindefault{display:inline-block;margin-left:7px;font-size:10px;font-weight:700;color:#c47d16;background:#fdf2e2;border:1px solid #f0d2a0;border-radius:5px;padding:1px 6px;vertical-align:middle}
.bk-secwarn{display:flex;align-items:flex-start;gap:11px;background:#fdf4e7;border:1px solid #f0d2a0;color:#8a5a16;border-radius:11px;padding:12px 15px;margin:0 0 14px;font-size:13px;line-height:1.5}
.bk-secwarn svg{flex-shrink:0;margin-top:1px}
.bk-secwarn b{color:#6e4710}
.bk-secwarn code{background:#f6e3c4;padding:1px 6px;border-radius:5px;font-family:var(--mono);font-size:12px}
.bk-pinrow{display:flex;gap:6px;align-items:center}
.bk-pinrow input{flex:1;border:1px solid var(--line);background:#fff;border-radius:8px;padding:8px 10px;font-family:var(--mono);font-size:13px}
.bk-minibtn{border:1px solid var(--line);background:#fff;color:var(--accent2);border-radius:7px;padding:6px 11px;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.bk-minibtn:hover{border-color:var(--accent);background:#f3f8ff}
.bk-emailcell{color:var(--ink2);font-size:12px}
.bk-statpill{display:inline-block;font-size:11px;font-weight:600;border-radius:20px;padding:3px 11px}
.bk-statpill.on{background:#e7f4ec;color:#1f6f43}
.bk-statpill.off{background:#f1f1f1;color:#8a8a8a}
.bk-useredit{scroll-margin-top:20px}
.bk-editrow>td{background:#f6faff;padding:0 !important;border-bottom:2px solid var(--accent)}
.bk-inlineedit{padding:16px 18px}
.bk-inlineedit .bk-subhead:first-child{margin-top:2px}
.bk-icon-btn.on{background:var(--brand-grad);color:#fff;border-color:transparent}
.bk-usertable tbody tr.bk-editrow:hover>td{background:#f6faff}
.bk-rolebadge{font-size:11px;font-weight:700;padding:3px 11px;border-radius:14px;text-transform:capitalize}
.bk-rolebadge.r-admin{background:#fdeae4;color:#c0392f}.bk-rolebadge.r-manager{background:#fbf0db;color:#9a6510}.bk-rolebadge.r-member{background:#eef4fd;color:#1f5fb8}
.bk-permgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:9px}
.bk-subhead{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);margin:18px 0 10px;padding-top:14px;border-top:1px solid var(--line)}
.bk-permchip{display:flex;align-items:center;gap:7px;border:1px solid var(--line);background:#fff;color:var(--muted);font-family:var(--sans);font-size:12.5px;font-weight:500;padding:9px 12px;border-radius:9px;cursor:pointer;transition:all .14s}
.bk-permchip:hover{border-color:var(--accent)}
.bk-permchip.on{background:#eef4fd;border-color:var(--accent);color:var(--accent2);font-weight:600}
.bk-permchip.on svg{color:var(--accent)}
.bk-timeinput{border:1px solid var(--line);background:#fff;border-radius:8px;padding:6px 8px;font-family:var(--mono);font-size:12px;width:108px}
.bk-monthinput{border:1px solid var(--line);background:#fff;border-radius:8px;padding:6px 10px;font-family:var(--sans);font-size:12.5px}

/* settings hub */
.bk-settings{display:grid;grid-template-columns:230px minmax(0,1fr);gap:18px;align-items:start}
.bk-setbody{min-width:0}
@media(max-width:980px){
  .bk-settings{grid-template-columns:minmax(0,1fr)}
  .bk-settabs{flex-direction:row;overflow-x:auto;overflow-y:visible;max-height:none;position:static;gap:6px;padding-bottom:6px;-webkit-overflow-scrolling:touch}
  .bk-setgroup{display:contents}
  .bk-setgroup-h{display:none}
  .bk-settab{white-space:nowrap;flex:0 0 auto;border:1px solid var(--line)}
  .bk-settab.on{border-color:var(--accent)}
}
.bk-settabs{display:flex;flex-direction:column;position:sticky;top:18px;max-height:calc(100vh - 36px);overflow-y:auto;padding-right:2px}
.bk-setgroup{display:flex;flex-direction:column;gap:2px;margin-bottom:10px;background:#f5f8fc;border:1px solid var(--line);border-radius:12px;padding:7px 8px 9px}
.bk-setgroup:last-child{margin-bottom:0}
.bk-setgroup-h{font-size:10px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--muted);padding:5px 8px 5px}
.bk-settab{display:flex;align-items:center;gap:10px;border:none;background:none;color:var(--ink2);font-family:var(--sans);font-size:13.5px;font-weight:500;padding:9px 12px;border-radius:9px;cursor:pointer;text-align:left;transition:all .14s}
.bk-settab:hover{background:#eaf1fb}
.bk-settab.on{background:var(--brand-grad);color:#fff;font-weight:600}
.bk-settab.on svg{color:#fff}
.bk-setbody .bk-form-grid{margin-top:4px}
.bk-toggle{display:flex;align-items:center;gap:13px;width:100%;border:1px solid var(--line);background:#fff;border-radius:11px;padding:13px 15px;cursor:pointer;text-align:left;margin-top:12px;transition:all .15s;font-family:var(--sans)}
.bk-toggle:hover{border-color:var(--accent)}
.bk-toggle b{font-size:13.5px;color:var(--ink);display:block}
.bk-toggle em{font-style:normal;font-size:11.5px;color:var(--muted);display:block;margin-top:2px}
.bk-toggle-sw{width:40px;height:23px;border-radius:14px;background:#cdd9e8;position:relative;flex-shrink:0;transition:all .18s}
.bk-toggle-sw:after{content:"";position:absolute;width:17px;height:17px;border-radius:50%;background:#fff;top:3px;left:3px;transition:all .18s;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.bk-toggle.on .bk-toggle-sw,.bk-modtile.on .bk-toggle-sw{background:var(--brand-grad)}
.bk-toggle.on .bk-toggle-sw:after,.bk-modtile.on .bk-toggle-sw:after{left:20px}
.bk-modgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px}
.bk-modtile{display:flex;align-items:center;gap:11px;border:1px solid var(--line);background:#fff;border-radius:11px;padding:13px 15px;cursor:pointer;font-family:var(--sans);font-size:13.5px;font-weight:500;color:var(--ink2);transition:all .14s}
.bk-modtile.on{border-color:var(--accent);color:var(--ink);background:#f6faff}
.bk-rolecols{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:980px){.bk-rolecols{grid-template-columns:1fr}}
.bk-rolehd{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted);margin-bottom:10px;font-weight:500}
.bk-permgrid.bk-locked .bk-permchip.locked{cursor:default;opacity:.85}
.bk-permchip.locked:hover{border-color:var(--accent)}
.bk-rolecols .bk-permgrid{grid-template-columns:1fr}
.bk-deptlist{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:14px}
.bk-deptchip{display:flex;align-items:center;gap:8px;background:#f6faff;border:1px solid var(--line);border-radius:20px;padding:6px 8px 6px 13px;font-size:13px;font-weight:500}
.bk-deptadd{display:flex;gap:10px;align-items:center}
.bk-deptadd input{flex:1;border:1px solid var(--line);background:#fff;border-radius:9px;padding:10px 12px;font-family:var(--sans);font-size:13.5px}
.bk-deptadd input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.12)}
.bk-deptadd .bk-submit{margin-top:0}

/* table tools: search + sortable headers + filter bars */
.bk-tabletools{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;flex-wrap:wrap}
.bk-search{display:flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--line);border-radius:9px;padding:0 8px 0 12px;flex:1;max-width:340px}
.bk-search input{border:none;outline:none;background:none;padding:9px 0;font-family:var(--sans);font-size:13px;flex:1;color:var(--ink)}
.bk-search button{border:none;background:none;cursor:pointer;color:var(--muted);display:flex;padding:4px}
.bk-search button:hover{color:var(--accent)}
.bk-count{font-size:12px;color:var(--muted);font-family:var(--mono)}
.bk-sortable{cursor:pointer;user-select:none;white-space:nowrap;transition:color .12s}
.bk-sortable:hover{color:var(--accent)}
.bk-filters{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:12px}
.bk-filters select{border:1px solid var(--line);background:#fff;border-radius:8px;padding:8px 11px;font-family:var(--sans);font-size:12.5px;color:var(--ink2);cursor:pointer}
.bk-filters .bk-search{flex:0 1 260px}
.bk-clearbtn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);background:#fff;color:var(--muted);font-family:var(--sans);font-size:12px;font-weight:500;padding:7px 11px;border-radius:8px;cursor:pointer}
.bk-clearbtn:hover{border-color:var(--accent);color:var(--accent)}

/* points leaderboard */
.bk-podium{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:18px;align-items:end}
@media(max-width:680px){.bk-podium{grid-template-columns:1fr}}
.bk-podium-card{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:22px 16px 18px;text-align:center;box-shadow:0 4px 16px rgba(11,37,69,.06)}
.bk-podium-card.p1{border-color:#e8b923;background:linear-gradient(180deg,#fffaf0,#fff);transform:translateY(-8px)}
.bk-podium-card.p2{border-color:#cdd9e8}
.bk-podium-card.p3{border-color:#e8c4a8}
.bk-podium-medal{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;margin:0 auto 10px;box-shadow:0 3px 10px rgba(0,0,0,.18)}
.bk-podium-name{font-family:var(--serif);font-weight:600;font-size:15px;color:var(--ink)}
.bk-podium-dept{font-size:11.5px;font-weight:500;margin-top:2px}
.bk-podium-pts{font-family:var(--serif);font-weight:700;font-size:26px;color:var(--ink);margin-top:8px}
.bk-podium-pts span{font-size:12px;font-weight:500;color:var(--muted)}
.bk-rankbadge{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;border-radius:7px;background:#eef2f7;color:var(--ink2);font-family:var(--mono);font-size:12px;font-weight:600;padding:0 6px}
.bk-rankbadge.top{background:var(--brand-grad);color:#fff}
.bk-totpts{font-family:var(--serif);font-weight:700;font-size:15px}
.bk-ptbreak{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
@media(max-width:760px){.bk-ptbreak{grid-template-columns:repeat(2,1fr)}}
.bk-ptseg{border:1px solid var(--line);border-radius:11px;padding:12px;text-align:center;background:#fbfcfe}
.bk-ptseg span{display:block;font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.bk-ptseg b{display:block;font-family:var(--serif);font-weight:700;font-size:22px;margin:4px 0 2px}
.bk-ptseg em{font-style:normal;font-size:11px;color:var(--muted)}
.bk-ptseg.pos b{color:#1f6f43}.bk-ptseg.neg b{color:#c0392f}
.bk-ptseg.total{background:#0b2545;border-color:#0b2545}
.bk-ptseg.total span,.bk-ptseg.total em{color:#9fc0ea}.bk-ptseg.total b{color:#fff}

/* users: email + pin + last login */
.bk-emailinput{border:1px solid var(--line);background:#fff;border-radius:8px;padding:6px 9px;font-family:var(--mono);font-size:12px;width:100%;min-width:170px;color:var(--accent2)}
.bk-emailinput:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.12)}
.bk-lastlogin{font-size:11.5px;color:var(--muted);white-space:nowrap}
.bk-subhd{font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin:18px 0 4px}

/* allocation resource planner */
.bk-alloc-bar{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:18px;background:#fff;border:1px solid var(--line);border-radius:13px;padding:12px 16px}
.bk-segwrap{display:inline-flex;background:#eef2f7;border-radius:10px;padding:3px}
.bk-segbtn{border:none;background:none;font-family:var(--sans);font-size:13px;font-weight:600;color:var(--muted);padding:7px 16px;border-radius:8px;cursor:pointer;transition:all .14s}
.bk-segbtn.on{background:#fff;color:var(--accent);box-shadow:0 1px 4px rgba(11,37,69,.12)}
.bk-modetabs{margin:0 0 18px}
.bk-modetabs .bk-segbtn{display:inline-flex;align-items:center;gap:6px}
.bk-bigtabs{display:flex;width:100%;padding:5px;margin:2px 0 18px}
.bk-bigtabs .bk-segbtn{flex:1;justify-content:center;gap:9px;font-size:15px;padding:13px 20px;border-radius:9px}
.bk-bigtabs .bk-segbtn.on{box-shadow:0 2px 8px rgba(11,37,69,.14)}
.bk-carrybox{margin-top:14px;font-size:12.5px;color:#8a4b16;background:#fff6ec;border:1px solid #f1d9bd;border-left:3px solid #d98c1f;border-radius:8px;padding:10px 13px}
.bk-periodnav{display:flex;align-items:center;gap:8px}
.bk-periodnav>button{width:32px;height:32px;border:1px solid var(--line);background:#fff;border-radius:8px;font-size:18px;line-height:1;color:var(--ink2);cursor:pointer}
.bk-periodnav>button:hover{border-color:var(--accent);color:var(--accent)}
.bk-periodlabel{font-family:var(--serif);font-weight:600;font-size:15px;color:var(--ink);min-width:180px;text-align:center}
.bk-todaybtn{width:auto !important;padding:0 13px !important;font-family:var(--sans);font-size:12.5px;font-weight:600}
.bk-alloc-bar .bk-field-inline{margin-left:auto}
.bk-alloc-table td{vertical-align:middle}
.bk-cellsel{border:1px solid transparent;background:transparent;border-radius:7px;padding:5px 8px;font-family:var(--sans);font-size:12.5px;max-width:170px;cursor:pointer;color:var(--ink);transition:all .12s}
.bk-cellsel:hover{background:#eef4fd;border-color:#dbe6f4}
.bk-cellsel:focus{outline:none;background:#fff;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-qtyinput{border:1px solid transparent;background:transparent;border-radius:7px;padding:5px 7px;font-family:var(--mono);font-size:12.5px;width:58px;text-align:right;transition:all .12s}
.bk-dateinput{border:1px solid transparent;background:transparent;border-radius:7px;padding:5px 7px;font-family:var(--mono);font-size:12px;width:140px;color:var(--ink2);transition:all .12s}
.bk-dateinput:hover,.bk-qtyinput:hover{background:#eef4fd;border-color:#dbe6f4}
.bk-dateinput:focus,.bk-qtyinput:focus{outline:none;background:#fff;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.12)}
/* employee task list — clean card layout */
.bk-tlist{display:flex;flex-direction:column;gap:11px;padding:2px 8px 8px}
.bk-tcard{display:flex;background:#fff;border:1px solid var(--line);border-radius:13px;overflow:hidden;transition:box-shadow .14s,border-color .14s}
.bk-tcard:hover{border-color:#cfdef2;box-shadow:0 4px 16px rgba(11,37,69,.07)}
.bk-tcard.done{background:#f8fbf9;border-color:#d6e8dc}
.bk-tcard-stripe{width:4px;flex-shrink:0;align-self:stretch}
.bk-tcard-body{flex:1;min-width:0;padding:13px 16px 15px;display:flex;flex-direction:column;gap:11px}
.bk-tcard-head{display:flex;align-items:center;justify-content:space-between;gap:14px}
.bk-tcard-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1}
.bk-tcard-titlesel{position:relative;display:inline-flex;align-items:center;gap:7px;max-width:100%;border:1px solid transparent;border-radius:8px;padding:6px 10px 6px 9px;cursor:pointer;transition:all .12s}
.bk-tcard-titlesel:hover{background:#eef4fd;border-color:#dbe6f4}
.bk-tcard-titlesel:focus-within{background:#fff;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-tcard-titlesel b{font-size:15px;font-weight:600;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bk-tcard-titlesel svg{color:var(--muted);flex-shrink:0}
.bk-tcard-titlesel select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:none;-webkit-appearance:none;appearance:none}
.bk-tcard-head-r{display:flex;align-items:center;gap:10px;flex-shrink:0}
.bk-tcard-status{display:flex;align-items:center;gap:8px}
.bk-tcard-acts{display:flex;gap:5px;flex-wrap:wrap}
.bk-tact{display:inline-flex;align-items:center;gap:5px;background:#f4f7fb;border:1px solid #e2e9f2;border-radius:8px;padding:7px 11px;font-family:var(--sans);font-size:12.5px;font-weight:600;color:var(--ink2);cursor:pointer;transition:all .12s}
.bk-tact svg{color:var(--ink);opacity:.7}
.bk-tact:hover{background:#eaf2fe;border-color:#c6daf6;color:var(--accent)}
.bk-tact:hover svg{color:var(--accent);opacity:1}
.bk-tact:disabled{opacity:.4;cursor:not-allowed}
.bk-tact:disabled:hover{background:#f4f7fb;border-color:#e2e9f2;color:var(--ink2)}
.bk-tact:disabled:hover svg{color:var(--ink)}
.bk-tact.del:hover{background:#fdecea;border-color:#f1c6bf;color:#c0392f}
.bk-tact.del:hover svg{color:#c0392f}
/* ===== console: editable task card + filters-right toolbar ===== */
.bk-toolbar-end{justify-content:flex-end}
.bk-tlist-console{padding:4px 0 6px}
.bk-tcard.editable .bk-tcard-fields{grid-template-columns:repeat(auto-fit,minmax(148px,1fr))}
.bk-tcard.editable .bk-tcard-named{align-items:center}
.bk-cardtitlesel{border:1px solid transparent;background:transparent;font-family:var(--sans);font-size:15px;font-weight:600;color:var(--ink);border-radius:8px;padding:6px 8px;cursor:pointer;max-width:240px;transition:all .12s}
.bk-cardtitlesel:hover{background:#eef4fd;border-color:#dbe6f4}
.bk-cardtitlesel:focus{outline:none;background:#fff;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-tcard-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;border-top:1px solid var(--line2);padding-top:13px}
.bk-tcard-f{display:flex;flex-direction:column;gap:6px;margin:0;min-width:0}
.bk-tcard-f>span{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
.bk-tcard-f>select,.bk-tcard-f>input,.bk-tcard-f .bk-cellsel,.bk-tcard-f .bk-dateinput{width:100%;max-width:100%;margin:0;background:#f6f8fc;border:1px solid #e6edf5;border-radius:9px;padding:9px 11px;min-height:38px;font-family:var(--sans);font-size:13px;color:var(--ink);cursor:pointer;transition:all .12s}
.bk-tcard-f>select:hover,.bk-tcard-f .bk-cellsel:hover,.bk-tcard-f .bk-dateinput:hover{background:#eef4fd;border-color:#cddff3}
.bk-tcard-f>select:focus,.bk-tcard-f>input:focus,.bk-tcard-f .bk-cellsel:focus,.bk-tcard-f .bk-dateinput:focus{outline:none;background:#fff;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
.bk-tcard-f .bk-effchip{width:100%;margin:0;background:#f6f8fc;border:1px solid #e6edf5;border-radius:9px;padding:0 8px;min-height:38px;color:var(--ink2);gap:5px}
.bk-tcard-f .bk-effchip.set{background:#eef4ff;border-color:#cfe0fb}
.bk-tcard-f .bk-effchip select{max-width:none;flex:1;font-size:12.5px}
.bk-statussel-card{border:1px solid var(--line);background:#fff;border-radius:9px;padding:9px 14px;font-family:var(--sans);font-size:13px;font-weight:600;cursor:pointer;transition:all .12s;min-width:122px}
.bk-statussel-card:hover{border-color:var(--accent)}
.bk-statussel-card:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(31,111,235,.14)}
@media(max-width:860px){.bk-tcard-fields{grid-template-columns:1fr 1fr;gap:14px}}
@media(max-width:600px){
  .bk-tlist{padding:2px 0 4px}
  .bk-tcard-body{padding:13px 14px 14px}
  .bk-tcard-head{flex-wrap:wrap}
  .bk-tcard-title{flex:1 1 100%}
  .bk-tcard-head-r{width:100%;justify-content:space-between;gap:8px}
  .bk-tcard-status{flex:1}
  .bk-tcard-status>*{flex:1;justify-content:center;min-height:44px}
  .bk-tcard-acts{opacity:1}
  .bk-tcard-fields{gap:12px}
}
/* ===== MyTasks toolbar + filters dropdown ===== */
.bk-tasktoolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 6px}
.bk-tasktoolbar .bk-bucket{margin:0}
.bk-filterdd{position:relative}
.bk-filterbtn{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1px solid var(--line);border-radius:9px;padding:8px 12px;font-family:var(--sans);font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;transition:all .12s}
.bk-filterbtn:hover{border-color:#c6d6ea;background:#f7fafe}
.bk-filterbtn.open,.bk-filterbtn.active{border-color:var(--accent);color:var(--accent)}
.bk-filterchev{transition:transform .15s}
.bk-filterchev.open{transform:rotate(180deg)}
.bk-filterbadge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;background:var(--accent);color:#fff;border-radius:9px;font-size:11px;font-weight:700}
.bk-filterscrim{position:fixed;inset:0;z-index:40}
.bk-filterpanel{position:absolute;top:calc(100% + 7px);right:0;z-index:41;width:268px;background:#fff;border:1px solid var(--line);border-radius:13px;box-shadow:0 16px 40px rgba(11,37,69,.16);padding:8px;animation:bk-pop .14s ease}
@keyframes bk-pop{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
.bk-filterpanel-h{display:flex;align-items:center;justify-content:space-between;padding:6px 8px 9px}
.bk-filterpanel-h b{font-size:13px;color:var(--ink)}
.bk-filterclear{background:none;border:none;color:var(--accent);font-family:var(--sans);font-size:12px;font-weight:600;cursor:pointer;padding:0}
.bk-filterclear:hover{text-decoration:underline}
.bk-filtersearch{display:flex;align-items:center;gap:7px;background:#f5f8fc;border:1px solid #e6edf5;border-radius:9px;padding:0 10px;margin:2px 0 4px}
.bk-filtersearch svg{color:var(--muted);flex-shrink:0}
.bk-filtersearch input{flex:1;min-width:0;border:none;background:none;outline:none;font-family:var(--sans);font-size:12.5px;color:var(--ink);padding:9px 0}
.bk-filtersearch button{background:none;border:none;color:var(--muted);cursor:pointer;display:flex;padding:2px}
.bk-filtersearch button:hover{color:var(--ink)}
.bk-shownpill{display:inline-flex;align-items:center;gap:5px;background:var(--brand-soft,#e7f0fd);color:var(--accent);border-radius:999px;padding:8px 14px;font-size:12.5px;font-weight:600;white-space:nowrap}
.bk-shownpill b{font-size:14px;font-weight:700}
.bk-fgroup{border-top:1px solid var(--line2)}
.bk-fgroup-h{width:100%;display:flex;align-items:center;gap:8px;background:none;border:none;padding:10px 8px;cursor:pointer;font-family:var(--sans);text-align:left;border-radius:8px}
.bk-fgroup-h:hover{background:#f5f8fc}
.bk-fgroup-label{font-size:12.5px;font-weight:600;color:var(--ink2);flex:1}
.bk-fgroup-val{font-size:12px;color:var(--muted)}
.bk-fgroup-val.set{color:var(--accent);font-weight:600}
.bk-fgroup-chev{color:var(--muted);transition:transform .15s;flex-shrink:0}
.bk-fgroup.open .bk-fgroup-chev{transform:rotate(180deg)}
.bk-fgroup-opts{display:flex;flex-direction:column;gap:1px;padding:2px 0 8px;max-height:208px;overflow-y:auto}
.bk-fopt{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;background:none;border:none;padding:8px 12px;border-radius:8px;font-family:var(--sans);font-size:12.5px;color:var(--ink2);cursor:pointer;text-align:left}
.bk-fopt:hover{background:#f0f5fc}
.bk-fopt.on{background:#eaf2fe;color:var(--accent);font-weight:600}
.bk-fopt svg{color:var(--accent);flex-shrink:0}
/* ===== task card: labels, read-only fields, brief, edit banner ===== */
.bk-tcard-head{align-items:center;flex-wrap:wrap}
.bk-tcard-head-r{align-items:center;flex-wrap:wrap}
.bk-tcard-named{display:flex;flex-direction:row;align-items:baseline;gap:9px;min-width:0}
.bk-tcard-flabel{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);flex-shrink:0}
.bk-tcard-dname{font-size:15px;font-weight:600;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bk-tcard-statuswrap{display:flex;flex-direction:row;align-items:center;gap:9px}
.bk-tcard-fval{font-size:13.5px;color:var(--ink);font-weight:500;padding:7px 0 2px}
.bk-tcard-byline{font-size:11.5px;color:var(--muted);margin-top:-2px}
.bk-tcard-byline b{color:var(--ink2);font-weight:600}
.bk-tcard-editbanner{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;padding:8px 11px;border-radius:9px}
.bk-tcard-editbanner.pending{background:#fff6e8;color:#a96a12;border:1px solid #f0dcb8}
.bk-tcard-editbanner.rej{background:#fdecea;color:#b3382c;border:1px solid #f2c9c3}
.bk-tcard-editbanner svg{flex-shrink:0}
.bk-tcard-brief{display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--line2);padding-top:11px}
.bk-tcard-ref{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;font-size:12.5px;font-weight:600;color:var(--accent);text-decoration:none;background:#eef4ff;border:1px solid #d8e6fb;padding:5px 11px;border-radius:8px;transition:background .12s}
.bk-tcard-ref:hover{background:#e0ecfe}
.bk-tcard-ref.static{color:var(--ink2);background:#f4f7fb;border-color:#e6edf5;cursor:default;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bk-tcard-note{font-size:12.5px;color:var(--ink2);line-height:1.55}
.bk-tcard-note span{font-weight:700;color:var(--muted);text-transform:uppercase;font-size:10px;letter-spacing:.05em;margin-right:6px}
/* ===== edit-request modal ===== */
.bk-editreq{max-width:460px;width:94vw}
.bk-editreq .bk-modal-head{display:flex;align-items:flex-start;gap:12px;padding:18px 20px 14px}
.bk-editreq-ic{width:38px;height:38px;border-radius:11px;background:#eef4ff;color:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.bk-editreq-htext{flex:1;min-width:0}
.bk-editreq-htext h3{margin:0;font-size:16px}
.bk-editreq-htext p{margin:3px 0 0;font-size:12px;color:var(--muted);line-height:1.5}
.bk-editreq-body{display:grid;grid-template-columns:1fr 1fr;gap:13px;padding:6px 20px 4px}
.bk-editreq-foot{display:flex;justify-content:flex-end;gap:9px;padding:16px 20px 20px}
/* ===== approvals: edit-request diff ===== */
.bk-apprtag.edit{background:#eef0ff;color:#5b54d6}
.bk-apprtag.report{background:#e6f6f1;color:#147a5c}
.bk-repedit{border:1px solid var(--line);border-radius:12px;background:var(--card);margin-bottom:10px;overflow:hidden}
.bk-repedit-head{display:flex;align-items:center;gap:10px;padding:11px 14px;cursor:pointer;flex-wrap:wrap}
.bk-repedit-head:hover{background:var(--line2)}
.bk-repedit-d{font-weight:700;color:var(--ink);font-size:13.5px;min-width:120px}
.bk-repedit-m{display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--muted)}
.bk-repedit-m b{color:var(--ink2)}
.bk-repedit-r{margin-left:auto;display:flex;align-items:center;gap:8px}
.bk-repstatus{font-size:11px;font-weight:700;padding:2px 9px;border-radius:999px}
.bk-repstatus.ok{background:#e7f3ec;color:#1f6f43}
.bk-repstatus.pend{background:#fdf3e0;color:#b3771a}
.bk-repstatus.rej{background:#fdecea;color:#c0392f}
.bk-repedit-body{padding:4px 14px 14px;border-top:1px solid var(--line2)}
.bk-repedit-task{display:flex;align-items:flex-start;gap:10px;padding:9px 0;border-bottom:1px solid var(--line2)}
.bk-repedit-task:last-child{border-bottom:none}
.bk-repedit-task.off{opacity:.5}
.bk-repedit-task input[type=checkbox]{width:17px;height:17px;margin-top:1px;accent-color:var(--accent);cursor:pointer}
.bk-repedit-tl b{font-size:13px;color:var(--ink)}
.bk-repedit-tmeta{display:flex;gap:8px;flex-wrap:wrap;font-size:11px;color:var(--muted);margin-top:2px}
.bk-repedit-foot{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}
.bk-repedit-banner{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;padding:8px 11px;border-radius:9px;margin:8px 0}
.bk-repedit-banner.pend{background:#fdf3e0;color:#b3771a}
.bk-repedit-banner.rej{background:#fdecea;color:#c0392f}
.bk-repedit-banner.rej span{display:flex;align-items:center;gap:7px;flex:1}
.bk-repedit-dismiss{flex:none;border:1px solid #e7b4ad;background:#fff;color:#c0392f;font-weight:600;font-size:11.5px;border-radius:7px;padding:4px 11px;cursor:pointer}
.bk-repedit-dismiss:hover{background:#fdecea}
.bk-rejpanel{border:1px solid #f1d7d2;background:#fffaf9}
.bk-tag.warn{background:#fdecea;color:#c0392f}
.bk-rejrow{display:flex;align-items:flex-start;gap:12px;padding:11px 0;border-top:1px solid var(--line2)}
.bk-rejrow:first-of-type{border-top:none}
.bk-rejrow-main{flex:1;min-width:0}
.bk-rejrow-d{display:flex;align-items:center;gap:9px;flex-wrap:wrap;font-size:13px;color:var(--ink)}
.bk-rejrow-reason{font-style:italic;color:var(--muted);font-weight:500;font-size:12px}
.bk-rejrow-dismiss{flex:none;display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);background:#fff;color:var(--ink2);font-weight:600;font-size:12px;border-radius:8px;padding:6px 12px;cursor:pointer}
.bk-rejrow-dismiss:hover{background:var(--brand-soft);border-color:var(--accent);color:var(--accent)}
.bk-rejrow-actions{flex:none;display:flex;flex-direction:column;gap:6px;align-items:stretch}
.bk-rejrow-resend{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:none;background:var(--accent);color:#fff;font-weight:600;font-size:12px;border-radius:8px;padding:6px 12px;cursor:pointer}
.bk-rejrow-resend:hover{background:#1a5fd0}
.bk-rejrow-date{border:none;background:none;padding:0;font:inherit;font-weight:700;color:var(--ink);cursor:pointer;text-decoration:underline;text-decoration-color:var(--line)}
.bk-rejrow-date:hover{color:var(--accent)}
/* report header */
.bk-rephead{padding:0;overflow:hidden;border-left:4px solid var(--line)}
.bk-rephead.st-ok{border-left-color:#2f8f5b}
.bk-rephead.st-pend{border-left-color:#d98c1f}
.bk-rephead.st-rej{border-left-color:#c0392f}
.bk-rephead.st-none{border-left-color:#9fb2c8}
.bk-rephead-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 18px;border-bottom:1px solid var(--line2);flex-wrap:wrap}
.bk-rephead-nav{display:flex;align-items:center;gap:8px}
.bk-rephead-nav>button{width:30px;height:30px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--ink2);font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.bk-rephead-nav>button:hover:not(:disabled){border-color:var(--accent);color:var(--accent)}
.bk-rephead-nav>button:disabled{opacity:.4;cursor:default}
.bk-rephead-date{display:flex;align-items:center;gap:8px;font-size:15px;color:var(--ink)}
.bk-rephead-today{font-size:10.5px;font-weight:700;color:var(--accent);background:var(--brand-soft);padding:2px 8px;border-radius:20px;text-transform:uppercase;letter-spacing:.04em}
.bk-rephead-jump{border:none;background:none;color:var(--accent);font-weight:600;font-size:12.5px;cursor:pointer;padding:0 4px}
.bk-rephead-right{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.bk-rephead-pick{border:1px solid var(--line);border-radius:8px;padding:6px 9px;font:inherit;font-size:12.5px;color:var(--ink2);background:#fff}
.bk-rephead-metrics{display:flex;gap:10px;padding:14px 18px;flex-wrap:wrap}
.bk-rephead-metrics .bk-metric{flex:1;min-width:90px}
.bk-repstate{display:inline-flex;align-items:center;gap:5px;font-weight:700;font-size:12px;padding:5px 11px;border-radius:20px}
.bk-repstate.sm{font-size:11px;padding:3px 9px}
.bk-repstate.ok{background:#e7f6ec;color:#2f8f5b}
.bk-repstate.pend{background:#fdf3e0;color:#b3771a}
.bk-repstate.rej{background:#fdecea;color:#c0392f}
.bk-repstate.none{background:#eef2f7;color:#6b829c}
.bk-repsection-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-weight:700;font-size:13px;color:var(--ink);margin:16px 0 9px;padding-bottom:7px;border-bottom:1px solid var(--line2)}
.bk-repsection-h span{font-weight:600;font-size:11.5px;color:var(--muted)}
.bk-repcard.off{opacity:.62}
.bk-repcard-x{color:#c0392f;font-weight:600}
.bk-rep-list.locked .bk-repcard{cursor:default}
/* report log timeline */
.bk-replog{margin-top:16px;border-top:1px solid var(--line2);padding-top:13px}
.bk-replog-h{font-weight:700;font-size:12px;color:var(--ink2);margin-bottom:9px;text-transform:uppercase;letter-spacing:.03em}
.bk-replog-row{display:flex;align-items:center;gap:10px;padding:6px 0;font-size:12.5px;color:var(--ink2)}
.bk-replog-dot{flex:none;width:9px;height:9px;border-radius:50%;background:#9fb2c8}
.bk-replog-dot.cat-create{background:#1f6feb}.bk-replog-dot.cat-approve{background:#2f8f5b}.bk-replog-dot.cat-reject{background:#c0392f}.bk-replog-dot.cat-request{background:#d98c1f}.bk-replog-dot.cat-edit{background:#6b3fc4}
.bk-replog-main{flex:1;min-width:0}
.bk-replog-main b{color:var(--ink);font-weight:600}
.bk-replog-by{color:var(--muted)}
.bk-replog-time{flex:none;color:var(--muted);font-size:11.5px}
/* report history */
.bk-rephist{display:flex;flex-direction:column;gap:7px}
.bk-rephist-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:10px;padding:10px 13px;cursor:pointer}
.bk-rephist-row:hover{border-color:var(--accent);background:var(--brand-soft)}
.bk-rephist-row.active{border-color:var(--accent);box-shadow:0 0 0 2px var(--brand-soft)}
.bk-rephist-d{font-weight:700;font-size:13px;color:var(--ink);min-width:96px}
.bk-rephist-m{flex:1;font-size:12px;color:var(--muted)}
/* report approval toggles */
.bk-repappr{margin-top:16px;border-top:1px solid var(--line2);padding-top:14px}
.bk-repappr-h{display:flex;align-items:center;gap:7px;font-weight:700;font-size:13.5px;color:var(--ink);margin-bottom:6px}
.bk-repappr-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 0;border-top:1px solid var(--line2)}
.bk-repappr-row>div{display:flex;flex-direction:column;gap:2px}
.bk-repappr-row>div b{font-size:13px;color:var(--ink)}
.bk-repappr-row>div span{font-size:12px;color:var(--muted)}
.bk-apprdiff{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}
.bk-apprdiffchip{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--ink2);background:#f4f7fb;border:1px solid #e6edf5;border-radius:7px;padding:3px 9px}
.bk-apprdiffchip em{font-style:normal;font-weight:700;color:var(--muted);text-transform:uppercase;font-size:9.5px;letter-spacing:.04em;margin-right:2px}
.bk-apprdiffchip b{color:var(--ink);font-weight:600}
.bk-apprdiff-none{font-size:12px;color:var(--muted)}
/* ===== activity log ===== */
.bk-actfilters{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:0 0 14px}
.bk-actfilters .bk-field-inline{margin:0}
.bk-actfilters .bk-search{flex:1;min-width:160px}
.bk-actwrap{display:flex;flex-direction:column;gap:18px}
.bk-actday-h{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:0 0 9px;padding-bottom:7px;border-bottom:1px solid var(--line2)}
.bk-actlist{display:flex;flex-direction:column;gap:2px}
.bk-actrow{display:flex;align-items:flex-start;gap:12px;padding:10px 8px;border-radius:10px;transition:background .12s}
.bk-actrow:hover{background:#f7fafe}
.bk-actrow-ic{width:34px;height:34px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;color:#fff;letter-spacing:.02em}
.bk-actrow-main{flex:1;min-width:0}
.bk-actrow-top{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.bk-actrow-top b{font-size:13.5px;color:var(--ink);font-weight:600}
.bk-actrow-target{font-size:13px;color:var(--ink2);font-weight:500}
.bk-actrow-detail{font-size:12px;color:var(--muted);margin-top:3px;line-height:1.5;word-break:break-word}
.bk-actrow-time{font-size:11.5px;color:var(--muted);flex-shrink:0;white-space:nowrap;padding-top:2px;font-variant-numeric:tabular-nums}
.bk-acttag{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;padding:2px 8px;border-radius:6px}
.bk-acttag.cat-create{background:#e7f0fd;color:#1f6feb}
.bk-acttag.cat-edit{background:#eef0f6;color:#4a5a72}
.bk-acttag.cat-delete,.bk-acttag.cat-reject{background:#fdecea;color:#c0392f}
.bk-acttag.cat-request{background:#fff4e2;color:#b06a12}
.bk-acttag.cat-approve{background:#e7f3ec;color:#1f6f43}
.bk-acttag.cat-att{background:#ede9fb;color:#6b3fc4}
.bk-actrow-ic.cat-create{background:#1f6feb}
.bk-actrow-ic.cat-edit{background:#7a8aa3}
.bk-actrow-ic.cat-delete,.bk-actrow-ic.cat-reject{background:#c0392f}
.bk-actrow-ic.cat-request{background:#d98c1f}
.bk-actrow-ic.cat-approve{background:#2f8f5b}
.bk-actrow-ic.cat-att{background:#6b3fc4}
@media(max-width:600px){.bk-actrow-time{display:none}.bk-actfilters .bk-search{min-width:120px}}
@media(max-width:600px){
  .bk-tasktoolbar{gap:9px}
  .bk-filterdd{width:100%}
  .bk-filterbtn{width:100%;justify-content:center}
  .bk-filterpanel{width:100%;left:0;right:0}
  .bk-tcard-statuswrap{flex:1;align-items:stretch}
  .bk-editreq-body{grid-template-columns:1fr}
}
.bk-alloc-grouphd td{background:#f4f8fd;padding:9px 12px;border-top:2px solid var(--line)}
.bk-alloc-grouphd b{font-size:13.5px;color:var(--ink)}
.bk-alloc-group:first-of-type .bk-alloc-grouphd td{border-top:none}

/* employee-centric: profile + focus banner */
.bk-avatar{width:54px;height:54px;border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--serif);font-weight:700;font-size:20px;flex-shrink:0;box-shadow:0 3px 10px rgba(11,37,69,.18)}
.bk-avatar.sm{width:40px;height:40px;font-size:15px;border-radius:11px}
.bk-profile-head{display:flex;align-items:center;gap:16px;margin-bottom:16px}
.bk-profile-name{font-family:var(--serif);font-weight:600;font-size:20px;color:var(--ink);display:flex;align-items:center;gap:10px}
.bk-profile-meta{font-size:13.5px;color:var(--ink2);margin-top:2px}
.bk-profile-sub{font-size:12px;color:var(--muted);margin-top:3px}
.bk-profilepick{display:flex;gap:8px;flex-wrap:wrap}
.bk-profilepick select{border:1px solid var(--line);background:#fff;border-radius:8px;padding:7px 11px;font-family:var(--sans);font-size:13px;cursor:pointer}
.bk-focusbanner{display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:#fff;border:1px solid var(--accent);border-radius:13px;padding:13px 18px;margin-bottom:18px;box-shadow:0 4px 14px rgba(31,111,235,.10)}
.bk-focus-id{min-width:150px}
.bk-focus-id b{font-family:var(--serif);font-weight:600;font-size:15px;color:var(--ink);display:block}
.bk-focus-id span{font-size:12px;color:var(--muted)}
.bk-focus-metrics{display:flex;gap:24px;flex-wrap:wrap;flex:1}
.bk-focus-metrics>div{display:flex;flex-direction:column}
.bk-focus-metrics span{font-size:10.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.bk-focus-metrics b{font-family:var(--serif);font-weight:700;font-size:18px;color:var(--ink);margin-top:2px}
.bk-focus-metrics .bk-qtyinput{width:64px;font-size:16px;font-family:var(--serif);font-weight:700}

/* ===================== RESPONSIVE (last, so it overrides base rules) ===================== */
@media(max-width:1240px){.bk-grid-stats{gap:12px}}
@media(max-width:980px){
  .bk-side{position:fixed;left:0;top:0;z-index:50;height:100vh;width:268px;transform:translateX(-100%);transition:transform .25s ease;box-shadow:0 0 50px rgba(0,0,0,.35)}
  .bk-side.open{transform:translateX(0)}
  .bk-hamburger{display:inline-flex}
  .bk-navclose{display:block}
  .bk-top{padding:16px 20px 14px}
  .bk-content{padding:18px 20px 40px}
  .bk-h1{font-size:21px}
  .bk-grid-stats{gap:12px}
  .bk-grid-2{grid-template-columns:1fr}
  .bk-user-meta{display:none}
  .bk-form-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:760px){
  .bk-top{padding:12px 14px 12px}
  .bk-content{padding:14px 14px 36px}
  .bk-content>*{margin-bottom:14px}
  .bk-h1{font-size:18px}.bk-crumb{font-size:10px}
  .bk-grid-stats{gap:10px}
  .bk-panel{padding:14px 15px}
  .bk-card{border-radius:12px}
  .bk-saved{display:none}
  .bk-hello{padding:18px 18px}
  .bk-bigtabs{flex-wrap:wrap;padding:4px}
  .bk-bigtabs .bk-segbtn{flex:1 1 28%;font-size:13px;padding:10px 6px;gap:5px}
  .bk-stat-value{font-size:21px}
  .bk-repcontrols{gap:9px}.bk-repcontrols .bk-field{min-width:46%}
}
@media(max-width:520px){
  .bk-content{padding:12px 11px 32px}
  .bk-content>*{margin-bottom:12px}
  .bk-grid-stats{gap:8px}
  .bk-form-grid{grid-template-columns:1fr}
  .bk-stat{padding:11px 9px}.bk-stat-value{font-size:16px;margin-top:3px}.bk-stat-label{font-size:9px;letter-spacing:.02em}.bk-stat-sub{font-size:10px}
  .bk-hello{flex-direction:column;align-items:flex-start;gap:8px;padding:16px}
  .bk-hello-hi{font-size:19px}
  .bk-checkin-main{flex-direction:column;align-items:stretch;gap:12px}
  .bk-bigcheck{width:100%;justify-content:center}
  .bk-checkin-tick{align-self:center}
  .bk-fixrow{flex-direction:column;align-items:stretch;gap:7px}
  .bk-fixnote,.bk-fixday{min-width:0;width:100%}
  .bk-tlmeta{width:74px}.bk-tldate{width:46px;font-size:10px}
  .bk-reppresets{gap:5px}.bk-presetbtn{padding:5px 9px;font-size:11px}
  .bk-repbtns{flex-wrap:wrap}
  .bk-panel-head{flex-wrap:wrap;gap:8px}
  .bk-timefield select{padding:6px 2px;font-size:12px}
  .bk-h1{font-size:17px}
  .bk-user{display:none}
}
.bk-mobonly{display:none}
@media(max-width:600px){
  .bk-grid-stats,.bk-grid-stats.bk-stats3,.bk-grid-stats.bk-stats4{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  /* ---- global mobile robustness ---- */
  .bk-content{overflow-x:clip}
  .bk-tablewrap{overflow-x:auto;-webkit-overflow-scrolling:touch}
  .bk-tablewrap table:not(.bk-mtable){min-width:540px}
  .bk-modal{width:96vw;max-height:92vh}
  .bk-modal-head h3{font-size:15px}
  .bk-panel-head{flex-wrap:wrap;gap:8px}
  .bk-filters{flex-wrap:wrap;gap:8px}.bk-filters>*{flex:1 1 100%}.bk-filters select,.bk-filters input{width:100%}
  .bk-toolbar,.bk-taskbar{flex-wrap:wrap}
  /* ---- task lists as clean, simple cards (My Day / My Tasks) ---- */
  .bk-mtable thead{display:none}
  .bk-mtable tbody tr:nth-child(even)>td,.bk-mtable tbody tr:hover>td{background:transparent}
  .bk-mtable,.bk-mtable tbody{display:block;width:100%}
  .bk-mtable tr{display:block;border:1px solid var(--line);border-radius:13px;padding:0 14px;margin-bottom:11px;background:#fff;box-shadow:0 1px 3px rgba(11,37,69,.06)}
  .bk-mtable td{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 0;border:none;border-top:1px solid #f1f4f8;min-height:44px}
  .bk-mtable tr td:first-child{border-top:none}
  .bk-mtable td::before{content:attr(data-label);flex-shrink:0;font-size:12px;font-weight:600;color:var(--ink2)}
  .bk-mtable td>select,.bk-mtable td>input{margin-left:auto;min-height:42px;font-size:14px;flex:0 1 60%;max-width:60%}
  /* deliverable = card header */
  .bk-mtable td[data-label="Deliverable"]{flex-direction:column;align-items:stretch;gap:7px;padding:13px 0 11px}
  .bk-mtable td[data-label="Deliverable"]::before{display:none}
  .bk-mtable td[data-label="Deliverable"]>select{margin-left:0;flex:1;width:100%;max-width:100%;font-weight:600}
  .bk-mtable td[data-label="Deliverable"]>b{font-size:15px;color:var(--ink)}
  /* status = the clear action */
  .bk-mtable td[data-label="Status"]{flex-direction:column;align-items:stretch;gap:8px}
  .bk-mtable .bk-statussel,.bk-mtable .bk-astat{width:100%;max-width:100%;min-height:46px;font-size:14px}
  .bk-mtable .bk-multistatus{flex-direction:column;gap:8px;width:100%}
  .bk-mtable .bk-multistatus>*{width:100%;min-height:46px;justify-content:center;font-size:14px}
  .bk-mtable .bk-completebtn{width:100%;min-height:48px;font-size:15px;border-radius:10px}
  .bk-mtable td[data-label="Actions"]{justify-content:flex-end;gap:18px}
  .bk-mtable td[data-label="Actions"]::before{content:"";margin-right:auto}
  .bk-mtable .bk-icon-btn{min-width:44px;min-height:44px}
  .bk-mtable .bk-effchip{margin-top:4px;align-self:flex-start}
  .bk-mtable .bk-rownote{text-align:right}
  /* check-in: large, thumb-friendly */
  .bk-bigcheck{width:100%;justify-content:center;min-height:52px;font-size:15px;border-radius:12px}
  .bk-checkin-big{font-size:17px}
  .bk-completebtn{min-height:42px}
}
.bk-rowclick{cursor:pointer}
.bk-usertable tbody tr.bk-rowclick:hover>td{background:#f6faff}
@media(max-width:900px){
  .bk-usertable th:nth-child(2),.bk-usertable td:nth-child(2),
  .bk-usertable th:nth-child(3),.bk-usertable td:nth-child(3){display:none}
  .bk-usertable .bk-mobonly{display:block;font-size:11px;color:var(--accent2);white-space:normal;word-break:break-word}
}
@media(max-width:640px){
  .bk-inlineedit .bk-form-grid{grid-template-columns:1fr}
  .bk-inlineedit{padding:14px 13px}
  .bk-filters>*{flex:1 1 100%}
  .bk-filters select{width:100%}
  .bk-alloc-bar .bk-field-inline{min-width:0;flex:1 1 100%}
}
`;
