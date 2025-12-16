import { Badge } from "@/components/ui/Badge";

export default function AboutPage() {
    return (
        <div className="container px-4 md:px-8 py-12 md:py-20 max-w-4xl mx-auto">
            <div className="space-y-6">
                <Badge variant="outline" className="mb-4">Our Mission</Badge>
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Making Brands Understandable for Machines.
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    The internet is transitioning from a library of documents (indexed by Google) to a global brain of knowledge (synthesized by LLMs).
                    Kasparro exists to ensure your brand is correctly represented in this new world.
                </p>
            </div>

            <div className="mt-16 grid gap-12">
                <section>
                    <h2 className="text-2xl font-bold mb-4">Engineering Philosophy</h2>
                    <p className="text-muted-foreground mb-4">
                        We believe that "Brand Intelligence" in the AI era is an engineering problem, not a marketing one.
                        It requires structured data, clear semantic signals, and robust technical foundations.
                        We don't sell keywords; we engineer authority.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">The Team</h2>
                    <p className="text-muted-foreground">
                        Founded by engineers who built search infrastructure at scale. We saw the shift to Generative Search coming and realized verified brands would be left behind if they didn't adapt their data layer.
                    </p>
                </section>
            </div>
        </div>
    );
}
