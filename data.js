/*
 * ------------------------------------------------------------------
 *  Site content that changes often lives here.
 *  Edit this file to update people, abstracts and the schedule.
 *  Empty strings / empty lists show up on the site as
 *  "to be announced" placeholders.
 * ------------------------------------------------------------------
 */
window.SITE = {
  // Scientific organizers (each affiliation on its own line).
  // Their emails are also used as the contact addresses of the site.
  organizers: [
    { name: "Max Parente",     affiliation: ["University of Florida"],
      email: "parente.m@ufl.edu" },
    { name: "Roberta Tripodi", affiliation: ["INAF – Osservatorio Astronomico di Roma"],
      email: "roberta.tripodi@inaf.it" },
    { name: "Darko Donevski",  affiliation: ["National Centre for Nuclear Research, Warsaw", "SISSA, Trieste"],
      email: "darko.donevski@ncbj.gov.pl" }
  ],

  localOrganizers: [
    { name: "Chiara Feruglio", affiliation: ["INAF – Osservatorio Astronomico di Trieste"] }
  ],

  // Participants, in alphabetical order by surname: { name, affiliation }
  participants: [
    { name: "Hiddo Algera",            affiliation: "ASIAA, Taipei" },
    { name: "Ilse De Looze",           affiliation: "Ghent University" },
    { name: "Andreas Faisst",          affiliation: "Caltech / IPAC" },
    { name: "Ismael García-Bernete",   affiliation: "Centro de Astrobiología (CAB), Madrid" },
    { name: "Giuliano Lorenzon",       affiliation: "National Centre for Nuclear Research, Warsaw" },
    { name: "Allison Man",             affiliation: "University of British Columbia" },
    { name: "Kosei Matsumoto",         affiliation: "Ghent University" },
    { name: "Jed McKinney",            affiliation: "University of Texas at Austin" },
    { name: "Ambra Nanni",             affiliation: "National Centre for Nuclear Research, Warsaw" },
    { name: "Lorenzo Napolitano",      affiliation: "INAF – Osservatorio Astronomico di Roma" },
    { name: "Lara Pantoni",            affiliation: "Ghent University" },
    { name: "Curro Rodríguez-Montero", affiliation: "Kavli Institute for Cosmological Physics, University of Chicago" },
    { name: "Lucie Rowland",           affiliation: "Leiden Observatory" },
    { name: "Irene Shivaei",           affiliation: "Centro de Astrobiología (CAB), Madrid" },
    { name: "Laura Sommovigo",         affiliation: "Columbia University" },
    { name: "Aswin Vijayan",           affiliation: "University of Sussex" },
    { name: "Joris Witstok",           affiliation: "Cosmic Dawn Center (DAWN), Copenhagen" }
  ],

  // Abstract submission
  abstracts: {
    deadline: "",   // e.g. "15 January 2027"
    formUrl: ""     // e.g. a Google Form link
  },

  // Program. Each session: { time, title, speaker, type }
  // type is one of: "talk", "discussion", "break"
  // Tentative outline: times and speakers to be added later.
  schedule: [
    { day: "Monday", date: "1 March", sessions: [
      { time: "Morning",   title: "Welcome", type: "talk" },
      { time: "",          title: "Intro seminar: multi-wavelength perspective on dust evolution", type: "talk" },
      { time: "",          title: "Coffee break", type: "break" },
      { time: "",          title: "Talks + Q&A, observationally oriented", type: "talk" },
      { time: "",          title: "Lunch", type: "break" },
      { time: "Afternoon", title: "Long interactive discussion session", type: "discussion" },
      { time: "",          title: "Coffee & wrap-up", type: "break" }
    ]},
    { day: "Tuesday", date: "2 March", sessions: [
      { time: "Morning",   title: "Intro seminar: the dust–AGN connection", type: "talk" },
      { time: "",          title: "Coffee break", type: "break" },
      { time: "",          title: "Talks + Q&A, AGN oriented", type: "talk" },
      { time: "",          title: "Lunch", type: "break" },
      { time: "Afternoon", title: "Brainstorming: future proposal planning", type: "discussion" },
      { time: "",          title: "Coffee & wrap-up", type: "break" }
    ]},
    { day: "Wednesday", date: "3 March", sessions: [
      { time: "Morning",   title: "Intro seminar: dust models and simulations", type: "talk" },
      { time: "",          title: "Coffee break", type: "break" },
      { time: "",          title: "Talks + Q&A, modelling oriented", type: "talk" },
      { time: "",          title: "Lunch", type: "break" },
      { time: "Afternoon", title: "Discussion: bridging simulations and observations", type: "discussion" },
      { time: "",          title: "Coffee & wrap-up", type: "break" }
    ]},
    { day: "Thursday", date: "4 March", sessions: [
      { time: "Morning",   title: "Future facilities and cutting-edge simulations", type: "talk" },
      { time: "",          title: "Coffee break", type: "break" },
      { time: "",          title: "Talks + Q&A", type: "talk" },
      { time: "",          title: "Lunch", type: "break" },
      { time: "Afternoon", title: "Brainstorming: future proposal planning", type: "discussion" },
      { time: "",          title: "Coffee & wrap-up", type: "break" }
    ]},
    { day: "Friday", date: "5 March", sessions: [
      { time: "Morning",   title: "Talks + Q&A", type: "talk" },
      { time: "",          title: "Coffee break", type: "break" },
      { time: "",          title: "Summary seminar: how to move forward", type: "talk" },
      { time: "",          title: "Lunch", type: "break" },
      { time: "Afternoon", title: "Long interactive discussion session", type: "discussion" },
      { time: "",          title: "Final wrap-up", type: "break" }
    ]}
  ]
};
