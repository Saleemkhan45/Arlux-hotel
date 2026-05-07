import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import TeamMemberProfileSection from '../components/sections/TeamMemberProfileSection.jsx';
import TeamMemberSkillContactSection from '../components/sections/TeamMemberSkillContactSection.jsx';

export default function TeamDetailsPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Team Details"
        description=""
        image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury hotel team details"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Team Details' },
        ]}
        variant="immersive"
      />

      <TeamMemberProfileSection />
      <TeamMemberSkillContactSection />
      <AboutInstagramThemeSection />
    </div>
  );
}
