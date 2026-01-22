import { teamMembers, projects, stats, messages, type InsertMessage, type Message, type TeamMember, type Project, type Stat } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getTeamMembers(): Promise<TeamMember[]>;
  getProjects(): Promise<Project[]>;
  getStats(): Promise<Stat[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getTeamMembers(): Promise<TeamMember[]> {
    return await db.select().from(teamMembers);
  }

  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async getStats(): Promise<Stat[]> {
    return await db.select().from(stats);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  async seedData(): Promise<void> {
    const existingTeam = await this.getTeamMembers();
    if (existingTeam.length === 0) {
      // Seed Team
      await db.insert(teamMembers).values([
        {
          name: "Basinga M. Joy",
          role: "Executive Director",
          bio: "Holder of a BA in Management. Joy leads APV with a passion for women's rights and community development.",
          imageUrl: "/leadership/joy.jpg" 
        },
        {
          name: "Rudahunga Gilbert",
          role: "Legal Representative",
          bio: "Oversees the strategic direction of the organization and ensures alignment with our mission.",
          imageUrl: "/leadership/gilbert.jpeg"
        },
        {
          name: "Umutoni Mavis",
          role: "Treasurer",
          bio: "Coordinates administrative activities and ensures smooth operation of our programs.",
          imageUrl: "/leadership/mavis.jpeg"
        },
        {
          name: "Munyana Winnifred",
          role: "Secretary General",
          bio: "Dedicated leader managing organizational communications and strategic planning.",
          imageUrl: "/leadership/winnifred.jpeg"
        }
      ]);
    }

    const existingProjects = await this.getProjects();
    if (existingProjects.length === 0) {
      // Seed Projects
      await db.insert(projects).values([
        {
          title: "Teen Mothers Empowerment",
          description: "APV is committed to growing a conducive environment for young girls with the protection of teenage mothers and handicapped people. Our specialized project focuses on professional training in tailoring, a skill that serves as a powerful tool for social reintegration. \n\nBy providing this vocational training, we aim to contribute to the social reintegration of teenage mothers, helping them overcome the challenges of sexual violence, discrimination, and stigmatization. Tailoring is not just a skill; it is an income-generating activity that enables our beneficiaries to improve their socio-economic conditions. This newfound financial independence builds self-confidence, allowing these young women to cope with past traumas and empowering them to shape their own futures with dignity and strength. \n\nWe conduct community dialogues involving teen mothers and their parents to ensure a supportive environment at home and within the community, working closely with local sector offices to monitor progress and provide holistic support.",
          category: "Empowerment",
          imageUrl: "/images/project_tailoring.jpg"
        },
        {
          title: "Scholastic Materials for Orphans",
          description: "The Association for Promotion of the Vulnerable (APV) reaches out to primary school-going orphans across Rwanda to ensure that poverty does not stand in the way of their education. We believe that every child deserves the tools they need to succeed in the classroom. \n\nOur program specifically targets children in schools like Jurwa and Gasogi primary schools in the Ndera Sector. By providing essential scholastic materials—including notebooks, pens, bags, and uniforms—we help ease the financial burden on the guardians and foster families of these children. \n\nOur CEO, Joy Basinga, personally oversees these distributions to ensure they reach the most vulnerable children. This initiative is a core part of our mission to see all children who have dropped out of school return to the classroom and receive the quality education they deserve as the future generation of our nation.",
          category: "Education",
          imageUrl: "/images/project_education.jpg"
        },
        {
          title: "Goats for Families",
          description: "APV helps Rwandan weavers and other vulnerable people help themselves out of poverty through our 'Gift of Goats' initiative. In the rural landscape of Rwanda, goats are a highly valuable and sustainable asset for families and communities. \n\nGoats are ideally suited for small-scale rearing as they do not require extensive resources and can graze even on poor, dry land that is unsuitable for other livestock. A single goat can transform a family's life: they often have two or three kids a year, and families can sell some of these kids to generate much-needed income. \n\nWith these earnings, families can afford essential food, pay for their children's education, and access quality health care. Furthermore, goats provide manure that can be used to improve soil fertility for subsistence farming. This project promotes self-reliance and long-term socio-economic stability for the households we serve.",
          category: "Livelihood",
          imageUrl: "/images/project_goats.jpg"
        },
        {
          title: "Health Insurance Support",
          description: "Association for Promotion of Vulnerables (A.P.V) is eager to be part of Rwanda's national transformation process by improving the welfare of the most vulnerable citizens. Access to healthcare is a fundamental right, yet many families find the cost of national health insurance (Mutuelle de Santé) prohibitive. \n\nWe work extensively across districts like Gasabo, Kamonyi, Bugesera, and Rulindo to identify families in need and provide the necessary support to secure their health insurance. By ensuring that vulnerable groups have access to health insurance, we are protecting them from the devastating financial impact of medical emergencies and ensuring they can receive regular check-ups and treatment. \n\nThis initiative is carried out in close partnership with local government authorities to ensure that our social protection programs align with national poverty reduction goals, creating a healthier and more resilient society for everyone.",
          category: "Health",
          imageUrl: "/images/project_health.jpg"
        }
      ]);

      // Seed Stats
      await db.insert(stats).values([
        { label: "Youth Empowered", value: "100", icon: "Users" },
        { label: "Women Empowered", value: "140", icon: "Heart" },
        { label: "Children Helped", value: "280", icon: "Baby" },
        { label: "Families Helped", value: "50", icon: "Home" }
      ]);

      // Seed Team
      await db.insert(teamMembers).values([
        {
          name: "Basinga M. Joy",
          role: "Executive Director",
          bio: "Holder of a BA in Management. Joy leads APV with a passion for women's rights and community development.",
          imageUrl: "/leadership/joy.jpg" 
        },
        {
          name: "Rudahunga Gilbert",
          role: "Legal Representative",
          bio: "Oversees the strategic direction of the organization and ensures alignment with our mission.",
          imageUrl: "/leadership/gilbert.jpeg"
        },
        {
          name: "Umutoni Mavis",
          role: "Treasurer",
          bio: "Coordinates administrative activities and ensures smooth operation of our programs.",
          imageUrl: "/leadership/mavis.jpeg"
        },
        {
          name: "Munyana Winnifred",
          role: "Secretary General",
          bio: "Dedicated leader managing organizational communications and strategic planning.",
          imageUrl: "/leadership/winnifred.jpeg"
        }
      ]);
    }
  }
}

export const storage = new DatabaseStorage();
