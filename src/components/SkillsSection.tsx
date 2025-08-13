import { motion } from 'framer-motion';

// It's generally better to define components for UI elements like Card, Badge, etc.
// For this example, we'll create simple placeholder components.
// In your actual project, you would import these from your UI library (e.g., shadcn/ui).

const Card = ({ className, children }) => (
  <div className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children }) => <div className="flex flex-col space-y-1.5 p-6">{children}</div>;
const CardTitle = ({ className, children }) => <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const CardContent = ({ children }) => <div className="p-6 pt-0">{children}</div>;
const Badge = ({ className, children }) => (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
        {children}
    </span>
);


export default function SkillsSection() {
  
  const skills = {
    "Programming Languages": ["Python (Flask)", "Java", "C++"],
    "Web Development": ["HTML", "CSS", "JavaScript", "MERN Stack", "MongoDB", "Express.js", "React", "Node.js", "Responsive Design"],
    "Databases": ["SQL", "PostgreSQL", "MongoDB"],
    "Fundamentals": ["Data Structures", "Algorithms", "Computer Networks", "Operating Systems","Version Control"],
    "Tools & Platforms": ["Git", "GitHub", "RESTful APIs", "Postman", "Debugging"]
  };

  const skillCategories = Object.entries(skills);

  return (
    <section className="py-20 px-6 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-400">
            A look at the technologies and tools I work with.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map(([category, skillList], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Using a custom glass effect style */}
              <Card className="h-full bg-gray-800/30 backdrop-blur-sm border-gray-700/50 transition-all duration-300 hover:border-purple-400/60 hover:shadow-2xl hover:shadow-purple-500/10">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-purple-300">
                    {category}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <Badge 
                        key={skill}
                        className="bg-gray-700/50 text-gray-200 border-gray-600/50 hover:bg-purple-500/20 hover:text-purple-200 hover:border-purple-400/40 transition-colors cursor-pointer"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
