import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { contact } from "@/data/studio";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo.").max(80, "Nome muito longo."),
  email: z.string().trim().email("Informe um e-mail válido."),
  subject: z.string().trim().min(3, "Informe o assunto.").max(120, "Assunto muito longo."),
  message: z
    .string()
    .trim()
    .min(20, "Conte um pouco mais sobre o projeto (mínimo de 20 caracteres).")
    .max(2000, "Mensagem muito longa (máximo de 2000 caracteres)."),
});

type ContactForm = z.infer<typeof contactSchema>;

/**
 * Simula o envio do formulário.
 * Para plugar uma API real, substitua o corpo desta função por algo como:
 *
 *   const res = await fetch("/api/contato", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(data),
 *   });
 *   if (!res.ok) throw new Error("Falha no envio");
 *
 * (ex: Formspree, Resend, EmailJS ou um endpoint próprio)
 */
async function sendContact(data: ContactForm) {
  await new Promise((r) => setTimeout(r, 1200));
  console.log("[ARCH STUDIO] Mensagem de contato:", data);
}

export default function Contact() {
  useDocumentTitle("Contato");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  const onSubmit = async (data: ContactForm) => {
    try {
      await sendContact(data);
      toast.success("Mensagem enviada", { description: "Obrigado pelo contato. Responderemos em até dois dias úteis." });
      setSent(true);
      reset();
    } catch {
      toast.error("Não foi possível enviar", { description: "Tente novamente em instantes ou escreva para " + contact.email });
    }
  };

  const onInvalid = () =>
    toast.error("Verifique os campos", { description: "Alguns campos precisam de atenção antes do envio." });

  const fields = [
    { name: "name" as const, label: "Nome", type: "text", autoComplete: "name", placeholder: "Seu nome" },
    { name: "email" as const, label: "E-mail", type: "email", autoComplete: "email", placeholder: "voce@email.com" },
    { name: "subject" as const, label: "Assunto", type: "text", autoComplete: "off", placeholder: "Ex: Projeto residencial" },
  ];

  return (
    <>
      <PageHeader
        label="Contato"
        title={
          <>
            Conte-nos sobre <em className="italic">o seu</em> projeto.
          </>
        }
      />

      <section className="container grid gap-20 pb-section md:grid-cols-12 md:gap-10">
        {/* Informações */}
        <Reveal as="aside" className="space-y-12 md:col-span-4">
          <div>
            <p className="label mb-4">Endereço</p>
            <address className="not-italic leading-relaxed">
              {contact.address.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
          <div>
            <p className="label mb-4">Fale conosco</p>
            <a href={`mailto:${contact.email}`} className="link-underline block w-fit">{contact.email}</a>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="link-underline mt-2 block w-fit">{contact.phone}</a>
            <p className="mt-4 text-sm text-stone">{contact.hours}</p>
          </div>
          <div>
            <p className="label mb-4">Redes</p>
            <ul className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.2em]">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-earth">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Formulário */}
        <Reveal className="md:col-span-7 md:col-start-6" delay={120}>
          {sent ? (
            <div className="border-t border-ink pt-10" role="status">
              <p className="label">Mensagem recebida</p>
              <p className="mt-6 font-serif text-4xl font-light leading-tight tracking-tight md:text-5xl">
                Obrigado. Em breve entraremos em contato.
              </p>
              <button type="button" onClick={() => setSent(false)} className="link-underline mt-10 text-xs uppercase tracking-[0.2em]">
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="space-y-10" aria-label="Formulário de contato">
              <div className="grid gap-10 md:grid-cols-2">
                {fields.map((f) => (
                  <div key={f.name} className={f.name === "subject" ? "md:col-span-2" : ""}>
                    <Label htmlFor={f.name}>{f.label}</Label>
                    <Input
                      id={f.name}
                      type={f.type}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      aria-invalid={!!errors[f.name]}
                      aria-describedby={errors[f.name] ? `${f.name}-erro` : undefined}
                      {...register(f.name)}
                    />
                    {errors[f.name] && (
                      <p id={`${f.name}-erro`} role="alert" className="mt-2 text-xs text-destructive">
                        {errors[f.name]?.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div>
                <Label htmlFor="message">Mensagem</Label>
                <Textarea
                  id="message"
                  placeholder="Fale sobre o terreno, o programa, prazos e expectativas."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-erro" : undefined}
                  {...register("message")}
                />
                {errors.message && (
                  <p id="message-erro" role="alert" className="mt-2 text-xs text-destructive">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-relaxed text-stone">
                  Seus dados são usados apenas para responder a esta mensagem.
                </p>
                <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Enviar mensagem"}
                </Button>
              </div>
            </form>
          )}
        </Reveal>
      </section>
    </>
  );
}
