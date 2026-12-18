package edu.comillas.icai.gitt.pat.spring.mvc.ssr;

import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class SsrController {
    @GetMapping("/greeting")
    public String greeting(@RequestParam(name="name", required=false, defaultValue="Mundo") String name, Model model) {
        model.addAttribute("name", name);
        return "greeting";
    }

    @GetMapping("/contact")
    public String contact(Model model) {
        model.addAttribute("contact", new ContactForm("",""));
        return "contact";
    }

    @PostMapping("/contact")
    public String contact(@Valid @ModelAttribute("contact") ContactForm contact, BindingResult result, Model model) {
        if (!result.hasErrors()) {
            model.addAttribute("success", "Gracias " + contact.email() + ", tu mensaje ha sido recibido.");
        }
        return "contact";
    }
}
