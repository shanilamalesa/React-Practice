
const Team = [
  {
    id: 1,
    name: "John Doe",
    role: "Frontend Developer",
    avatar: "https://i.pravatar.cc/150?img=1",
    featured: true
  },
  {
    id: 2,
    name: "Peter parker",
    role: "Backend Developer",
    avatar: "https://i.pravatar.cc/150?img=2",
    featured: false
  },
  {
    id: 3,
    name: "Michael Chriss",
    role: "UI Designer",
    avatar: "https://i.pravatar.cc/150?img=3",
    featured: true
  }
];

// list rendering
// props
// parent → child data flow


//the parent component
function TeamSection() {
  return (
    <div>
      <h2>Our Team</h2>

      {/* rendering the team list , map()--> loops through the team array*/}
      {Team.map(member => {
        return <TeamMemberCard
          key={member.id}
          name={member.name}
          role={member.role}
          avatar={member.avatar}
          featured={member.featured}
        />
    })}
    </div>
  );
}

function TeamMemberCard({ name, role, avatar, featured }) {
  return (
    <div className="card">

        {/* If featured = true → show badge
        If featured = false → show nothing */}
        {featured && <span>Featured</span>}

        <Avatar image={avatar} />
        <TeamMemberInfo name={name} role={role} />

    </div>
  );
}

function Avatar({ image }) {
  return <img src={image} alt="avatar" width="80" />;
}

function TeamMemberInfo({ name, role }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}

export default TeamSection;