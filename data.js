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
    { name: "Darko Donevski",  affiliation: ["National Centre for Nuclear Research, Warsaw", "INAF – Osservatorio Astronomico di Trieste"],
      email: "darko.donevski@ncbj.gov.pl" }
  ],

  localOrganizers: [
    { name: "Chiara Feruglio", affiliation: ["INAF – Osservatorio Astronomico di Trieste"] }
  ],

  // Participants, in alphabetical order by surname, organizers at the end: { name, affiliation }
  participants: [
    { name: "Hiddo Algera",            affiliation: "ASIAA, Taipei" },
    { name: "Leindert Boogaard",       affiliation: "Leiden Observatory" },
    { name: "Ilse De Looze",           affiliation: "Ghent University" },
    { name: "Andreas Faisst",          affiliation: "Caltech / IPAC" },
    { name: "Ismael García-Bernete",   affiliation: "Centro de Astrobiología (CAB), Madrid" },
    { name: "Carlotta Gruppioni",      affiliation: "INAF – Osservatorio di Astrofisica e Scienza dello Spazio di Bologna" },
    { name: "Giuliano Lorenzon",       affiliation: "National Centre for Nuclear Research, Warsaw" },
    { name: "Allison Man",             affiliation: "University of British Columbia" },
    { name: "Kosei Matsumoto",         affiliation: "Ghent University" },
    { name: "Jed McKinney",            affiliation: "University of Texas at Austin" },
    { name: "Ambra Nanni",             affiliation: "National Centre for Nuclear Research, Warsaw" },
    { name: "Lorenzo Napolitano",      affiliation: "INAF – Osservatorio Astronomico di Roma" },
    { name: "Lara Pantoni",            affiliation: "Ghent University" },
    { name: "Giulia Rodighiero",       affiliation: "University of Padova" },
    { name: "Francisco Rodríguez-Montero", affiliation: "Kavli Institute for Cosmological Physics, University of Chicago" },
    { name: "Lucie Rowland",           affiliation: "Leiden Observatory" },
    { name: "Irene Shivaei",           affiliation: "Centro de Astrobiología (CAB), Madrid" },
    { name: "Laura Sommovigo",         affiliation: "Columbia University" },
    { name: "Aswin Vijayan",           affiliation: "University of Sussex" },
    { name: "Joris Witstok",           affiliation: "Cosmic Dawn Center (DAWN), Copenhagen" },
    // Organizers, listed at the end (alphabetical among themselves)
    { name: "Darko Donevski",          affiliation: "National Centre for Nuclear Research, Warsaw", organizer: true },
    { name: "Max Parente",             affiliation: "University of Florida", organizer: true },
    { name: "Roberta Tripodi",         affiliation: "INAF – Osservatorio Astronomico di Roma", organizer: true }
  ],

  // Abstract submission
  abstracts: {
    deadline: "20 December 2026",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdl4nVQ4f4L2wVCw9OXldXq5Byf5LqvBa9NielTknDBiiQ3Ng/viewform"
  },

  // Program: tentative outline, still to be defined.
  // Each session: { time, title, speaker, type }; type is "talk" or "discussion".
  schedule: [
    { day: "Monday", date: "1 March", sessions: [
      { title: "Introduction", type: "talk" },
      { title: "Talks on ALMA and JWST: dust and PAHs", type: "talk" },
      { title: "Discussion on ALMA and JWST results", type: "discussion" }
    ]},
    { day: "Tuesday", date: "2 March", sessions: [
      { title: "Talks on dust and AGN", type: "talk" },
      { title: "Discussion on dust and AGN", type: "discussion" }
    ]},
    { day: "Wednesday", date: "3 March", sessions: [
      { title: "Talks on dust simulations", type: "talk" },
      { title: "Discussion on simulations and observations", type: "discussion" }
    ]},
    { day: "Thursday", date: "4 March", sessions: [
      { title: "Brainstorm on future projects and proposals", type: "discussion" },
      { title: "Small-group work", type: "discussion" }
    ]},
    { day: "Friday", date: "5 March", sessions: [
      { title: "Summary", type: "talk" },
      { title: "Final discussion", type: "discussion" }
    ]}
  ]
};
