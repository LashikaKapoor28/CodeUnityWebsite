// Photo paths must point to approved portraits supplied by each team member.
// Empty photo fields omit the image instead of publishing invented portraits.
const teamGroups = [
  {
    title: "Leadership",
    members: [
      { name: "Lashika Kapoor", role: "Founder and Co-President", photo: "" },
      {
        name: "Saanvi Rangarajan",
        role: "Co-Founder and Co-President",
        photo: "",
      },
      {
        name: "Sneha Nagarajan",
        role: "Co-Founder and Co-President",
        photo: "",
      },
    ],
  },
  {
    title: "Technology",
    members: [
      {
        name: "Kabir Tiwari",
        role: "Chief Technology Officer (CTO)",
        photo: "",
      },
      { name: "Daze Zhang", role: "Chief Technology Officer (CTO)", photo: "" },
    ],
  },
  {
    title: "Outreach and Social Media",
    members: [
      { name: "Anvi Jain", role: "Outreach", photo: "" },
      {
        name: "Aashritha Katuri",
        role: "Outreach and Social Media",
        photo: "",
      },
      {
        name: "Katherine Nienstedt",
        role: "Outreach and Social Media",
        photo: "",
      },
      { name: "Nissi Sanju", role: "Outreach", photo: "" },
    ],
  },
  { title: "Team", members: [{ name: "Alfonso", role: "", photo: "" }] },
];

const directory = document.querySelector("[data-team-directory]");
if (directory) {
  for (const group of teamGroups) {
    const section = document.createElement("section");
    section.className = "team-group";

    const title = document.createElement("h3");
    title.textContent = group.title;

    const members = document.createElement("div");
    members.className = "team-members";

    for (const member of group.members) {
      const article = document.createElement("article");
      article.className = "team-member";

      if (member.photo) {
        const photo = document.createElement("img");
        photo.src = member.photo;
        photo.alt = member.name;
        photo.width = 480;
        photo.height = 600;
        photo.loading = "lazy";
        article.append(photo);
      }

      const name = document.createElement("h4");
      name.textContent = member.name;
      article.append(name);

      if (member.role) {
        const role = document.createElement("p");
        role.textContent = member.role;
        article.append(role);
      }

      members.append(article);
    }

    section.append(title, members);
    directory.append(section);
  }
}
