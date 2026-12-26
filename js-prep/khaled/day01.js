function MemberCard({name, role}) {
  return `${name} - ${role}`;
}

console.log(MemberCard({ name: "Khaled", role: "UI" }));