\NeedsTeXFormat{LaTeX2e}\ProvidesClass{cv}
\DeclareOption*{\PassOptionsToClass{\CurrentOption}{extarticle}}\ProcessOptions\relax
% ---- layout ----
\LoadClass{extarticle}
\setlength{\parindent}{0mm}
\pagestyle{empty}
\usepackage{moresize}
\usepackage{geometry}
\geometry{letterpaper, top=1.5cm, bottom=1.5cm, left=1.9cm, right=1.9cm}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{xcolor}
\usepackage{fontawesome}
\usepackage{titlesec}
\newcommand{\icon}[3]{{\csname fa#1\endcsname}\ifx&#3&\else\hspace{0.15cm}#3\fi}
\newcommand{\slashsep}{\hspace{2mm}/\hspace{2mm}}
\newenvironment{entrylist}{}{}
% ---- style ----
\usepackage[sfdefault,light]{plex-sans}
\usepackage{plex-mono}
\definecolor{accent}{HTML}{0F766E}\definecolor{muted}{HTML}{6B7280}
\usepackage[colorlinks,urlcolor=accent,linkcolor=accent]{hyperref}
\newcommand{\link}[2]{\href{#1}{#2}}
\newcommand{\cvsect}[1]{\par\vspace{10pt}{\ttfamily\bfseries\large\color{accent}\#\#\ \color{black}\lowercase{#1}}\par\vspace{3pt}}
% Entry: title left, date right, description below; boxed so a job never splits across pages
\newcommand{\entry}[4]{\par\noindent\parbox[t]{\textwidth}{%
  {\ttfamily\bfseries #2}\hfill{\ttfamily\small\color{muted}#1}\par
  {\raggedright #4\par}}\par\vspace{7pt}}
