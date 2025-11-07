import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import computerDept from "@/assets/computer-dept.jpg";
import mechanicalDept from "@/assets/mechanical-dept.jpg";
import electricalDept from "@/assets/electrical-dept.jpg";
import civilDept from "@/assets/civil-dept.jpg";

const Departments = () => {
  const departments = [
    {
      name: "Computer Engineering",
      description: "Software development, AI, machine learning, and cutting-edge computing technologies",
      hod: "Dr. Rajesh Kumar",
      image: computerDept,
      seats: 120
    },
    {
      name: "Mechanical Engineering",
      description: "Design, manufacturing, robotics, and thermal systems engineering",
      hod: "Dr. Priya Sharma",
      image: mechanicalDept,
      seats: 60
    },
    {
      name: "Electrical Engineering",
      description: "Power systems, electronics, control systems, and renewable energy",
      hod: "Dr. Amit Patel",
      image: electricalDept,
      seats: 60
    },
    {
      name: "Civil Engineering",
      description: "Infrastructure, construction management, and sustainable development",
      hod: "Dr. Sneha Desai",
      image: civilDept,
      seats: 60
    }
  ];

  return (
    <section id="departments" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Our Departments</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse range of engineering programs with state-of-the-art facilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {departments.map((dept, index) => (
            <Card 
              key={index} 
              className="overflow-hidden border-border hover:shadow-lg transition-all animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={dept.image}
                  alt={dept.name}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {dept.seats} Seats
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-2xl">{dept.name}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {dept.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Head of Department</p>
                    <p className="font-semibold text-foreground">{dept.hod}</p>
                  </div>
                  <Button variant="outline">Learn More</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;
