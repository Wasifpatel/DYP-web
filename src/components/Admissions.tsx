import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, FileText, CreditCard, Calendar } from "lucide-react";

const Admissions = () => {
  const admissionSteps = [
    {
      icon: FileText,
      title: "Application",
      description: "Fill out the online application form with required documents"
    },
    {
      icon: Calendar,
      title: "Entrance Exam",
      description: "Qualify through MHT-CET or JEE Main examination"
    },
    {
      icon: CheckCircle,
      title: "Document Verification",
      description: "Submit original documents for verification during counseling"
    },
    {
      icon: CreditCard,
      title: "Fee Payment",
      description: "Complete the admission by paying the required fees"
    }
  ];

  const eligibility = [
    "Passed HSC (12th) examination with Physics, Chemistry, and Mathematics",
    "Minimum 50% aggregate in PCM (45% for reserved categories)",
    "Valid score in MHT-CET or JEE Main entrance examination",
    "Age limit: 17 years as on 31st December of admission year"
  ];

  return (
    <section id="admissions" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Admissions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Begin your engineering journey with us
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div className="animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Admission Process</h3>
            <div className="space-y-4">
              {admissionSteps.map((step, index) => (
                <Card key={index} className="border-border">
                  <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Eligibility Criteria</h3>
            <Card className="border-border mb-6">
              <CardHeader>
                <CardTitle>Academic Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {eligibility.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle>Fee Structure (Annual)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Tuition Fee</span>
                    <span className="font-bold">₹1,20,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Development Fee</span>
                    <span className="font-bold">₹25,000</span>
                  </div>
                  <div className="border-t border-primary-foreground/20 pt-2 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold">₹1,45,000</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button className="w-full mt-6" size="lg">
              Download Prospectus
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
