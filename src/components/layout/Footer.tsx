import { Command, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

export function Footer() {
    return (
        <footer className="border-t py-12 md:py-16 lg:py-20 bg-muted/30">
            <div className="container px-4 md:px-8">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
                    <div className="flex flex-col space-y-4 lg:col-span-2">
                        <div className="flex items-center space-x-2">
                            <Command className="h-6 w-6 text-primary" />
                            <span className="font-bold text-xl">Kasparro</span>
                        </div>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            AI-native SEO & Brand Intelligence for the AI-first search era.
                        </p>
                        <div className="flex flex-col space-y-2 text-sm text-muted-foreground mt-4">
                            <h4 className="font-semibold text-foreground">Contact Us</h4>
                            <a href="mailto:vikram10072003@gmail.com" className="flex items-center hover:text-primary transition-colors">
                                <Mail className="h-4 w-4 mr-2" /> vikram10072003@gmail.com
                            </a>
                            <a href="tel:7462988781" className="flex items-center hover:text-primary transition-colors">
                                <Phone className="h-4 w-4 mr-2" /> +91 7462988781
                            </a>
                        </div>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold">Product</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li>Platform</li>
                            <li>Audit Modules</li>
                            <li>Pricing</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold">Company</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li>About</li>
                            <li>Blog</li>
                            <li>Careers</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold">Stay Updated</h3>
                        <div className="flex flex-col space-y-3">
                            <p className="text-xs text-muted-foreground">Subscribe to our newsletter.</p>
                            <div className="flex gap-2">
                                <Input placeholder="Email" className="h-9 bg-background" />
                                <Button size="sm" className="h-9">Subscribe</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground flex flex-col items-center gap-2">
                    <p>&copy; {new Date().getFullYear()} Kasparro Inc. All rights reserved.</p>
                    <p className="text-xs flex items-center">
                        Made with <span className="text-red-500 mx-1">❤️</span> by <span className="font-bold text-foreground ml-1">Vikram Kumar</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
