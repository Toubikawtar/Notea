import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

// Questions et logique de recommandation
const questions = [
  {
    id: 1,
    question: "Quelle ambiance préférez-vous ?",
    options: [
      { text: "Fraîche et énergisante", value: "fresh" },
      { text: "Mystérieuse et intense", value: "intense" },
      { text: "Douce et romantique", value: "sweet" },
      { text: "Boisée et naturelle", value: "woody" },
    ],
  },
  {
    id: 2,
    question: "Quel est votre moment idéal ?",
    options: [
      { text: "Une matinée ensoleillée", value: "fresh" },
      { text: "Une soirée élégante", value: "intense" },
      { text: "Un dîner aux chandelles", value: "sweet" },
      { text: "Une promenade en forêt", value: "woody" },
    ],
  },
  {
    id: 3,
    question: "Quelle note vous attire le plus ?",
    options: [
      { text: "Agrumes (Citron, Bergamote)", value: "fresh" },
      { text: "Épices (Poivre, Cannelle)", value: "intense" },
      { text: "Fleurs (Rose, Jasmin)", value: "sweet" },
      { text: "Bois (Santal, Cèdre)", value: "woody" },
    ],
  },
];

const recommendations = {
  fresh: {
    name: "Sauvage Dior",
    description: "Une fraîcheur radicale, brute et noble à la fois. Idéal pour ceux qui recherchent l'énergie et la liberté.",
    image: "/images/perfume-midnight-blue.png",
    notes: "Bergamote, Poivre, Ambroxan",
  },
  intense: {
    name: "Giorgio Armani",
    description: "Un mélange sophistiqué et profond. Parfait pour les personnalités charismatiques et mystérieuses.",
    image: "/images/perfume-gold-round.png",
    notes: "Cassis, Rose de Mai, Vanille",
  },
  sweet: {
    name: "Enchanted Blooms",
    description: "Une fragrance envoûtante et délicate. L'essence même de la passion et de la douceur.",
    image: "/images/perfume-amber-luxury.png",
    notes: "Jasmin, Fleur d'Oranger, Miel",
  },
  woody: {
    name: "Terre d'Hermès", // Placeholder name, using existing image for demo
    description: "Une connexion directe avec la nature. Des notes boisées et minérales pour une élégance authentique.",
    image: "/images/perfume-amber-luxury.png", // Reusing amber bottle for woody vibe
    notes: "Pamplemousse, Cèdre, Vétiver",
  },
};

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<keyof typeof recommendations | null>(null);

  const handleOptionClick = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers: string[]) => {
    // Compter les occurrences de chaque type
    const counts: Record<string, number> = {};
    finalAnswers.forEach((ans) => {
      counts[ans] = (counts[ans] || 0) + 1;
    });

    // Trouver le type avec le plus de votes
    let maxCount = 0;
    let bestMatch = "intense"; // Default fallback

    Object.entries(counts).forEach(([key, count]) => {
      if (count > maxCount) {
        maxCount = count;
        bestMatch = key;
      }
    });

    setResult(bestMatch as keyof typeof recommendations);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      <main className="flex-grow container py-32 flex flex-col items-center justify-center min-h-[80vh]">
        <div className="max-w-2xl w-full">
          {!result ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-serif text-primary">Define Your Fragrance</h1>
                <p className="text-gray-400 text-lg">Répondez à ces quelques questions pour découvrir votre signature olfactive.</p>
              </div>

              <div className="flex justify-center space-x-2 mb-8">
                {questions.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1 w-16 rounded-full transition-colors duration-300 ${
                      idx <= currentQuestion ? "bg-primary" : "bg-gray-700"
                    }`}
                  />
                ))}
              </div>

              <Card className="bg-card/50 border-primary/20 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-serif text-white mb-8 text-center">
                    {questions[currentQuestion].question}
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {questions[currentQuestion].options.map((option, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="h-auto py-6 text-lg border-white/10 hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 justify-start px-6 group"
                        onClick={() => handleOptionClick(option.value)}
                      >
                        <span className="w-6 h-6 rounded-full border border-white/30 mr-4 flex items-center justify-center group-hover:border-primary group-hover:bg-primary">
                          <span className="w-2 h-2 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                        {option.text}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="text-center space-y-8 animate-in zoom-in duration-700">
              <h2 className="text-3xl font-serif text-white">Votre Signature Olfactive</h2>
              
              <div className="relative bg-gradient-to-b from-primary/10 to-transparent p-1 rounded-lg">
                <div className="bg-black/80 p-8 rounded-lg border border-primary/30 relative overflow-hidden">
                  {/* Background Glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/2">
                      <img 
                        src={recommendations[result].image} 
                        alt={recommendations[result].name}
                        className="w-full h-auto object-contain max-h-[300px] drop-shadow-2xl"
                      />
                    </div>
                    
                    <div className="w-full md:w-1/2 text-left space-y-4">
                      <div className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs uppercase tracking-widest rounded-full mb-2">
                        Recommandé pour vous
                      </div>
                      <h3 className="text-3xl font-serif text-white">{recommendations[result].name}</h3>
                      <p className="text-gray-300 leading-relaxed">{recommendations[result].description}</p>
                      
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Notes Olfactives</p>
                        <p className="text-primary font-medium">{recommendations[result].notes}</p>
                      </div>
                      
                      <div className="pt-6 flex gap-4">
                        <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                          Découvrir <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={resetQuiz} title="Recommencer">
                          <RefreshCcw className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <Link href="/" className="inline-block text-gray-400 hover:text-white transition-colors underline underline-offset-4">
                Retour à l'accueil
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
