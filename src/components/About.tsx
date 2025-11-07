import { Award, Target, Eye, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Award,
      title: "Excellence",
      description: "NAAC A+ accredited institution with world-class education standards"
    },
    {
      icon: Target,
      title: "Mission",
      description: "To provide quality technical education and foster innovation"
    },
    {
      icon: Eye,
      title: "Vision",
      description: "To be a globally recognized center of engineering excellence"
    },
    {
      icon: TrendingUp,
      title: "Growth",
      description: "Continuous improvement and adaptation to industry needs"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">About DYPCET</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building tomorrow's engineers with a legacy of excellence spanning over four decades
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Our Legacy</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Established in 1984, D.Y. Patil College of Engineering and Technology has been at the forefront of technical education in India. Our institution is recognized by AICTE and affiliated with Savitribai Phule Pune University.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With state-of-the-art infrastructure, experienced faculty, and strong industry connections, we have successfully placed thousands of graduates in leading companies worldwide.
            </p>
          </div>

          <div className="animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Our Achievements</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">NAAC A+ Accreditation with 3.5 CGPA</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">NBA accredited programs in multiple disciplines</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">Recognized Research Center by SPPU</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">MOUs with leading industries and institutions</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow animate-scale-in">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
