import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  const interests = [
    { emoji: "🎮", label: "Esports" },
    { emoji: "💻", label: "Coding" },
    { emoji: "🎨", label: "Graphics & Web Design" },
    { emoji: "🧠", label: "Human Psychology" },
    { emoji: "✍️", label: "Writing & Reading" },
    { emoji: "🎶", label: "Music" },
    { emoji: "📈", label: "Business & Stock Market" },
    { emoji: "🚀", label: "Self-Improvement" }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground">Get to know the person behind the work</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8 fade-in">
            <Card className="card-hover" data-testid="card-education">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 gradient-text">Education</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground">Diploma in Computer Engineering</h4>
                    <p className="text-muted-foreground">St. John College of Engineering and Management</p>
                    <p className="text-sm text-muted-foreground">Second Year - Currently Enrolled</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">High School</h4>
                    <p className="text-muted-foreground">Anand Ashram English High School, Palghar</p>
                    <p className="text-sm text-muted-foreground">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover" data-testid="card-personality">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 gradient-text">Personality</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I'm known for being <strong>friendly</strong>, <strong>funny</strong>, and <strong>highly driven</strong>. 
                  I value humility in my daily interactions, but when it comes to my goals and ambitions, 
                  I don't back down. I believe in continuous learning and pushing boundaries.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="fade-in">
            <Card className="card-hover" data-testid="card-interests">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 gradient-text">Diverse Interests</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {interests.map((interest, index) => (
                    <div 
                      key={index}
                      className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50"
                      data-testid={`interest-${interest.label.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`}
                    >
                      <div className="text-2xl">{interest.emoji}</div>
                      <span className="font-medium">{interest.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
