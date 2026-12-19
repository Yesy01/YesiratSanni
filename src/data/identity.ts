const name = { first: "Yesirat", middle: "Adésọ̀lá", last: "Sanni" } as const;

export const identity = {
  name,
  fullName: `${name.first} ${name.middle} ${name.last}`,
  compactName: `${name.first} ${name.last}`,
  nickname: "Yessie",
  philosophy: "Building with Intent",
  academicProgramme: "an interdisciplinary major in Computer Science and Mathematics, with a minor in Psychology",
} as const;
