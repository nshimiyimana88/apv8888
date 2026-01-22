import { useTeamMembers } from "@/hooks/use-resources";
import { motion } from "framer-motion";
import { Loader2, Target, Eye, History } from "lucide-react";

export default function About() {
  const { data: team, isLoading } = useTeamMembers();

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="bg-muted text-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold mb-6 text-primary"
          >
            About APV
          </motion.h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            A story of community, resilience, and women leading change.
          </p>
        </div>
      </div>

      {/* History, Mission & Vision - Large Separate Sections */}
      <div className="flex flex-col">
        {/* History Section */}
        <section className="min-h-[60vh] flex items-center bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1"
              >
                <div className="inline-flex items-center space-x-2 text-secondary font-bold uppercase tracking-widest mb-6">
                  <History className="w-5 h-5" />
                  <span>Established 2007</span>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 text-primary leading-tight">Our History</h2>
                <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2007 by seven visionary volunteer women, the Association for Promotion of the Vulnerable (APV) began as a heartfelt response to the growing challenges faced by women and children in our community.
                  </p>
                  <p>
                    What started as a grassroots initiative in Kimironko has blossomed into a registered NGO that has served hundreds of families across Rwanda for over 15 years, transforming vulnerability into resilience.
                  </p>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2 relative"
              >
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="/images/hero_community.jpg" 
                    alt="APV History" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="min-h-[60vh] flex items-center bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                  <img 
                    src="/images/project_tailoring.jpg" 
                    alt="APV Mission" 
                    className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <div className="inline-flex items-center space-x-2 text-white/80 font-bold uppercase tracking-widest mb-6">
                  <Target className="w-5 h-5" />
                  <span>Our Purpose</span>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">Our Mission</h2>
                <div className="space-y-6 text-lg md:text-xl text-white/90 leading-relaxed">
                  <p>
                    Our mission is to promote education and women's rights while strengthening the economic power of beneficiaries through modern agriculture, vocational training, and sustainable development projects.
                  </p>
                  <p>
                    We believe in empowering individuals with the skills and resources they need to take control of their own lives and contribute meaningfully to the socio-economic development of Rwanda.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="min-h-[60vh] flex items-center bg-muted/30 relative overflow-hidden">
          <div className="container mx-auto px-4 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center space-x-2 text-accent font-bold uppercase tracking-widest mb-6">
                  <Eye className="w-5 h-5" />
                  <span>Our Future</span>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 text-primary leading-tight">Our Vision</h2>
                <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
                  <p>
                    We envision a society where human rights for women, men, boys, and girls are valued and respected for inclusive justice.
                  </p>
                  <p>
                    Our ultimate goal is a community where every individual has the capacity and ability to take decisions that shape their own lives and the community at large, moving beyond vulnerability into a future of shared prosperity.
                  </p>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="/images/project_education.jpg" 
                    alt="APV Vision" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      {/* Team Section */}
      <div className="bg-muted/30 py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-8 rounded-2xl overflow-hidden shadow-lg"
            >
              <img 
                src="/partners/meet_leadership_banner.jpg" 
                alt="Meet Our Leadership" 
                className="w-full h-auto"
              />
            </motion.div>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {[...(team || [])].sort((a, b) => {
              const order = ["Basinga M. Joy", "Rudahunga Gilbert", "Munyana Winnifred", "Umutoni Mavis"];
              return order.indexOf(a.name) - order.indexOf(b.name);
            }).map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] max-w-[320px]"
              >
                <div className="bg-background rounded-3xl p-8 shadow-sm border border-border text-center hover:shadow-xl transition-all duration-500 flex flex-col h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[100px] transition-all duration-500 group-hover:bg-primary/10" />
                  
                  <div className="relative w-40 h-40 mx-auto mb-8">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all duration-500" />
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl relative z-10 bg-white">
                      <img 
                        src={member.imageUrl || `https://ui-avatars.com/api/?name=${member.name}&background=random`} 
                        alt={member.name}
                        className={`w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 ${member.name === "Munyana Winnifred" ? "object-center" : "object-[center_20%]"}`} 
                      />
                    </div>
                  </div>
                  
                  <h3 className="font-display text-2xl font-bold text-primary mb-2">{member.name}</h3>
                  <div className="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase tracking-widest mb-6 mx-auto">
                    {member.role}
                  </div>
                  
                  <p className="text-muted-foreground text-base leading-relaxed flex-grow">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
