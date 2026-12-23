# Lok Sewa Computer Engineer – Paper I, Part I MCQ Practice

Offline practice website for **Federal (Sangh) Lok Sewa Aayog – Nepal Miscellaneous Service, Gazetted Third Class, Computer Engineer**,
**Paper I → Part I: General Awareness & General Ability Test (50 marks)**.

Written exam: Paper I on **2083/12/03**, Paper II on **2083/12/04**.

## How to use

1. Open `index.html` in any modern browser (double-click it). No internet or server is needed. Source links need internet.
2. Pick a topic from the sidebar. On mobile, tap ☰ to open it.
3. **Study mode** (default):
   - Answers are hidden at first.
   - Click an option to record your choice. It is saved in your browser.
   - Click **Show Answer & Explanation** to see the correct answer, the explanation and the source. Click again to hide it.
   - **Show All Answers** and **Hide All Answers** apply to the current topic only.
4. **Test mode**:
   - Answer every question, then press **Submit test**.
   - You get your score with Lok Sewa marking (+1 for a right answer, −0.2 for a wrong one).
   - After submitting, all answers are revealed.
5. **Search** (top bar) looks through every question, option and explanation.
6. **Show** filter: All Questions / Previous Exam Questions / Recommended by Me / Adapted from.
7. **Overview & syllabus coverage** (top of the sidebar) lists every syllabus item and subtopic with its question count.
8. Progress (attempted/total) appears in the sidebar. **Reset my progress** clears it.

## Question origin labels

Each question shows its origin label above the question, before the answer is revealed.

| Label | Meaning |
|---|---|
| **Previous Exam Question** | Used only when the exact question and its exam/year are verified from a real paper. **None are included yet**, because no past paper for this post could be verified. |
| **Adapted from: …** | A new question built from a named, checkable source (Constitution, Census 2078, Acts, UN/SAARC/BIMSTEC sites, etc.). The reference link appears with the answer. |
| **Recommended by Me** | An original practice question (all reasoning questions and some general-knowledge ones). A reference is given where a fact is involved. |

## Extra tags

- **⭐ High priority**: topics Lok Sewa asks often, including themes taken from real 7th-level Paper I exams.
- **⚠ Not fully sure**: an answer I could not confirm 100% against an official source. Each one explains why when you reveal the answer. Verify these before relying on them.
  The *Show* dropdown can filter by either tag.

## How the bank is organised

Paper I → Part I → Section → Topic → Subtopic. The structure follows the **official PSC syllabus PDF** (`../20231110070747654dd6c388682.pdf`, effective 2080/07/20).

- **Section 1: General Awareness & Contemporary Issues (25 marks)**, items 1.1–1.16
- **Section 2: General Reasoning Test (25 marks)**
  - 2.1 Logical reasoning (9)
  - 2.2 Numerical reasoning (8)
  - 2.3 Spatial reasoning (8)

The official PDF splits the reasoning test as Logical 9 / Numerical 8 / Spatial 8. That PDF is what this project follows. Extra item types from older syllabus lists are also covered inside the closest subtopic:
- jumbled words and common sense, under verbal ability
- matrix, under analytical reasoning
- rule detection, under image formation
- water images, under mirror images

Current size: **476 questions** (167 tagged ⭐ High priority, 17 tagged ⚠ Not fully sure) covering all 51 subtopics.

## Files

```
index.html        page shell
css/style.css     layout and theme (light/dark follows your system)
js/questions.js   syllabus structure + question bank (data only)
js/app.js         rendering, reveal/hide, search, filters, test mode, progress
```

### Adding questions

Add an object inside the relevant `add('topicId', 'Subtopic name', [...])` block in `js/questions.js`:

```js
{ q: 'Question text', o: ['opt A', 'opt B', 'opt C', 'opt D'], a: 1,   // a = index of the correct option
  e: 'Explanation', w: 'Why the others are wrong (optional)',
  og: 'A', on: 'Short source name',                                  // 'P' | 'A' | 'R'
  src: [['Source title', 'https://…']] }
```

The subtopic name must match one listed in `LS_SYLLABUS`. Options are shuffled automatically (seeded by the question text) so correct answers don't cluster on one letter. Use `fixed: true` to keep the original order (for example Assertion–Reason). Use `html: true` when the question contains a table or SVG figure.

## Accuracy notes

- Facts were checked as of **Mangsir 2083 (November 2026)**. Recent changes already included:
  - Nepal's LDC graduation preparatory period was extended to **24 Nov 2029** (UNGA, Oct 2026).
  - Balendra Shah became Prime Minister in March 2026.
- Facts where reliable sources disagreed were **left out**. For example, the 16th Plan's growth target is reported as both 7.1% and 7.3%.
- The Civil Service questions follow the **Civil Service Act, 2049**. If a Federal Civil Service Act replaces it before the exam, re-check that topic.
- Laws are examined as they stood **3 months before the exam date** (syllabus note 7).
