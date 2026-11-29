export interface Reference {
  id: string;
  title: string;
  meta: string;
  url?: string;
  note?: string;
}

export interface ReferenceGroup {
  id: string;
  title: string;
  latin: string;
  note: string;
  items: Reference[];
}

export const REFERENCE_GROUPS: ReferenceGroup[] = [
  {
    id: "primary",
    title: "النصوص الفلسفية الأصلية",
    latin: "Primary sources",
    note:
      "تعتمد الإحالات في هذا المعرض على الطبعات النقدية والترجمات المعتمدة المذكورة هنا. النصوص العربية المضمّنة هي ترجمات أُعدّت للعرض، مع ذكر الموضع الأصلي في كل اقتباس.",
    items: [
      {
        id: "plato-complete",
        title: "Plato, Complete Works",
        meta: "ed. J. M. Cooper, Indianapolis: Hackett, 1997.",
        note: "المرجع العام لكل محاورات أفلاطون، مع ترقيم ستفانوس.",
      },
      {
        id: "plato-symposium",
        title: "Plato, Symposium",
        meta: "trans. R. E. Allen, New Haven: Yale University Press, 1991.",
      },
      {
        id: "plato-republic",
        title: "Plato, Republic",
        meta: "trans. G. M. A. Grube, rev. C. D. C. Reeve, Indianapolis: Hackett, 1992.",
      },
      {
        id: "plato-gorgias",
        title: "Plato, Gorgias",
        meta: "trans. D. J. Zeyl, Indianapolis: Hackett, 1987.",
      },
      {
        id: "aristotle-complete",
        title: "Aristotle, The Complete Works of Aristotle",
        meta: "ed. J. Barnes, 2 vols., Princeton: Princeton University Press, 1984.",
      },
      {
        id: "aristotle-ne",
        title: "Aristotle, Nicomachean Ethics",
        meta: "trans. T. Irwin, 2nd ed., Indianapolis: Hackett, 1999.",
      },
      {
        id: "epicurus-reader",
        title: "Epicurus, The Epicurus Reader: Selected Writings and Testimonia",
        meta: "ed. and trans. B. Inwood and L. P. Gerson, Indianapolis: Hackett, 1994.",
      },
      {
        id: "long-sedley",
        title: "A. A. Long and D. N. Sedley, The Hellenistic Philosophers",
        meta: "2 vols., Cambridge: Cambridge University Press, 1987.",
        note: "مرجع أكاديمي للنصوص الهلنستية، بما فيها أبيقور والرواقيون.",
      },
      {
        id: "spinoza-ethics",
        title: "Spinoza, Ethics",
        meta:
          "in The Collected Works of Spinoza, vol. 1, ed. and trans. E. Curley, Princeton: Princeton University Press, 1985.",
      },
      {
        id: "schopenhauer-wwr",
        title: "Arthur Schopenhauer, The World as Will and Representation",
        meta: "trans. E. F. J. Payne, 2 vols., New York: Dover, 1969.",
      },
      {
        id: "nietzsche-bge",
        title: "Friedrich Nietzsche, Beyond Good and Evil",
        meta: "trans. W. Kaufmann, New York: Vintage, 1966.",
      },
      {
        id: "nietzsche-gm",
        title: "Friedrich Nietzsche, On the Genealogy of Morality",
        meta:
          "ed. K. Ansell-Pearson, trans. C. Diethe, Cambridge: Cambridge University Press, 1994.",
      },
      {
        id: "freud-se",
        title: "Sigmund Freud, The Standard Edition of the Complete Psychological Works",
        meta:
          "ed. and trans. J. Strachey, 24 vols., London: Hogarth Press, 1953–1974.",
        note:
          "خاصة: تفسير الأحلام (المجلدان 4–5)، ثلاث مقالات (7)، صعوبة في طريق التحليل النفسي (17)، الأنا والهو (19)، قلق في الحضارة (21).",
      },
      {
        id: "hegel-phenomenology",
        title: "G. W. F. Hegel, Phenomenology of Spirit",
        meta: "trans. A. V. Miller, Oxford: Oxford University Press, 1977.",
      },
      {
        id: "hegel-right",
        title: "G. W. F. Hegel, Elements of the Philosophy of Right",
        meta:
          "ed. A. W. Wood, trans. H. B. Nisbet, Cambridge: Cambridge University Press, 1991.",
      },
      {
        id: "sartre-bn",
        title: "Jean-Paul Sartre, Being and Nothingness",
        meta:
          "trans. H. E. Barnes, New York: Philosophical Library, 1956 (الأصل الفرنسي 1943).",
      },
      {
        id: "sartre-humanism",
        title: "Jean-Paul Sartre, Existentialism Is a Humanism",
        meta: "trans. C. Macomber, New Haven: Yale University Press, 2007.",
      },
      {
        id: "hobbes",
        title: "Thomas Hobbes, Leviathan",
        meta: "ed. R. Tuck, rev. student ed., Cambridge: Cambridge University Press, 1996.",
      },
      {
        id: "rousseau",
        title: "Jean-Jacques Rousseau, Discourse on the Origin of Inequality",
        meta:
          "in The Discourses and Other Early Political Writings, ed. V. Gourevitch, Cambridge: Cambridge University Press, 1997.",
      },
      {
        id: "kant",
        title: "Immanuel Kant, Groundwork of the Metaphysics of Morals",
        meta: "trans. M. Gregor, Cambridge: Cambridge University Press, 1998.",
      },
      {
        id: "girard",
        title: "René Girard, Deceit, Desire, and the Novel",
        meta:
          "trans. Y. Freccero, Baltimore: Johns Hopkins University Press, 1965 (الأصل الفرنسي 1961).",
      },
    ],
  },
  {
    id: "encyclopedias",
    title: "الموسوعات والمداخل المرجعية",
    latin: "Reference works",
    note:
      "اعتُمدت مداخل موسوعة ستانفورد للفلسفة (SEP) للتحقّق من التأويلات ومواضع النصوص، ويُنصح بها للقراءة المتقدّمة.",
    items: [
      {
        id: "sep-desire",
        title: "Stanford Encyclopedia of Philosophy, «Desire»",
        meta: "https://plato.stanford.edu/entries/desire/",
        url: "https://plato.stanford.edu/entries/desire/",
      },
      {
        id: "sep-plato",
        title: "Stanford Encyclopedia of Philosophy, «Plato»",
        meta: "https://plato.stanford.edu/entries/plato/",
        url: "https://plato.stanford.edu/entries/plato/",
      },
      {
        id: "sep-aristotle",
        title: "Stanford Encyclopedia of Philosophy, «Aristotle's Ethics»",
        meta: "https://plato.stanford.edu/entries/aristotle-ethics/",
        url: "https://plato.stanford.edu/entries/aristotle-ethics/",
      },
      {
        id: "sep-epicurus",
        title: "Stanford Encyclopedia of Philosophy, «Epicurus»",
        meta: "https://plato.stanford.edu/entries/epicurus/",
        url: "https://plato.stanford.edu/entries/epicurus/",
      },
      {
        id: "sep-ancient-ethics",
        title: "Stanford Encyclopedia of Philosophy, «Ancient Ethical Theory»",
        meta: "https://plato.stanford.edu/entries/ethics-ancient/",
        url: "https://plato.stanford.edu/entries/ethics-ancient/",
      },
      {
        id: "sep-spinoza",
        title: "Stanford Encyclopedia of Philosophy, «Spinoza»",
        meta: "https://plato.stanford.edu/entries/spinoza/",
        url: "https://plato.stanford.edu/entries/spinoza/",
      },
      {
        id: "sep-schopenhauer",
        title: "Stanford Encyclopedia of Philosophy, «Arthur Schopenhauer»",
        meta: "https://plato.stanford.edu/entries/schopenhauer/",
        url: "https://plato.stanford.edu/entries/schopenhauer/",
      },
      {
        id: "sep-nietzsche",
        title: "Stanford Encyclopedia of Philosophy, «Nietzsche»",
        meta: "https://plato.stanford.edu/entries/nietzsche/",
        url: "https://plato.stanford.edu/entries/nietzsche/",
      },
      {
        id: "sep-freud",
        title: "Stanford Encyclopedia of Philosophy, «Freud»",
        meta: "https://plato.stanford.edu/entries/freud/",
        url: "https://plato.stanford.edu/entries/freud/",
      },
      {
        id: "sep-hegel",
        title: "Stanford Encyclopedia of Philosophy, «Hegel»",
        meta: "https://plato.stanford.edu/entries/hegel/",
        url: "https://plato.stanford.edu/entries/hegel/",
      },
      {
        id: "sep-sartre",
        title: "Stanford Encyclopedia of Philosophy, «Jean-Paul Sartre»",
        meta: "https://plato.stanford.edu/entries/sartre/",
        url: "https://plato.stanford.edu/entries/sartre/",
      },
    ],
  },
  {
    id: "secondary",
    title: "دراسات ومراجع ثانوية",
    latin: "Secondary literature",
    note:
      "أعمال أكاديمية محرَّرة أو منشورة لدى دور نشر جامعية، استُعين بها في التأويل والسياق التاريخي.",
    items: [
      {
        id: "ferrari",
        title: "The Cambridge Companion to Plato's Republic",
        meta: "ed. G. R. F. Ferrari, Cambridge: Cambridge University Press, 2007.",
      },
      {
        id: "warren",
        title: "The Cambridge Companion to Epicureanism",
        meta: "ed. J. Warren, Cambridge: Cambridge University Press, 2009.",
      },
      {
        id: "della-rocca",
        title: "M. Della Rocca, Spinoza",
        meta: "London: Routledge, 2008.",
      },
      {
        id: "janaway",
        title: "C. Janaway, Schopenhauer: A Very Short Introduction",
        meta: "Oxford: Oxford University Press, 2002.",
      },
      {
        id: "kaufmann",
        title: "W. Kaufmann, Nietzsche: Philosopher, Psychologist, Antichrist",
        meta: "4th ed., Princeton: Princeton University Press, 1974.",
      },
      {
        id: "lear",
        title: "J. Lear, Freud",
        meta: "London: Routledge, 2005.",
      },
      {
        id: "gardner",
        title: "S. Gardner, Sartre's 'Being and Nothingness'",
        meta: "London: Continuum, 2009.",
      },
      {
        id: "pinkard",
        title: "T. Pinkard, Hegel: A Biography",
        meta: "Cambridge: Cambridge University Press, 2000.",
      },
      {
        id: "stern",
        title: "R. Stern, Hegel and the 'Phenomenology of Spirit'",
        meta: "London: Routledge, 2002.",
      },
    ],
  },
  {
    id: "images",
    title: "مصادر الصور التاريخية والأعمال البصرية",
    latin: "Image credits",
    note:
      "الصور التاريخية للفلاسفة حقيقية وليست مولّدة بالذكاء الاصطناعي. أما الأعمال المفاهيمية في هذا المعرض فقد أُنتجت خصيصًا له، وهي أعمال فنية لا وثائق تاريخية.",
    items: [
      {
        id: "img-plato",
        title: "رأس أفلاطون، رخام",
        meta: "المتاحف الكابيتولينية، روما.",
      },
      {
        id: "img-aristotle",
        title: "تمثال أرسطو النصفي، رخام",
        meta: "نسخة رومانية عن ليسيبوس، قصر ألتيبس، روما.",
      },
      {
        id: "img-epicurus",
        title: "رأس أبيقور، رخام",
        meta: "متحف بالاتسو ماسيمو، روما.",
      },
      {
        id: "img-spinoza",
        title: "بورتريه سبينوزا، زيت على قماش",
        meta: "نحو 1665، مكتبة هرتسوغ أوغست، فولفنبوتل.",
      },
      {
        id: "img-schopenhauer",
        title: "داغيروتايب آرثر شوبنهاور",
        meta: "تصوير يوهانس شيفر، 1859.",
      },
      {
        id: "img-nietzsche",
        title: "صورة فريدريك نيتشه",
        meta: "تصوير فريدريش هارتمان، نحو 1875 (تلوين رقمي لاحق).",
      },
      {
        id: "img-freud",
        title: "صورة سيغموند فرويد",
        meta: "تصوير ماكس هالبرشتات، 1921 (تلوين لاحق).",
      },
      {
        id: "img-sartre",
        title: "صورة جان بول سارتر",
        meta: "1965، Wikimedia Commons.",
      },
      {
        id: "img-hegel",
        title: "بورتريه هيغل، زيت على قماش",
        meta: "ياكوب شليزينغر، 1831، المعرض الوطني القديم، برلين.",
      },
      {
        id: "img-art",
        title: "الأعمال المفاهيمية المولّدة",
        meta: "أُنتجت خصيصًا لمعرض «الرغبة» بوصفها أعمالًا فنية تصوّرية، لا صورًا وثائقية.",
      },
    ],
  },
];

export const REFERENCE_COUNT = REFERENCE_GROUPS.reduce(
  (total, group) => total + group.items.length,
  0,
);
