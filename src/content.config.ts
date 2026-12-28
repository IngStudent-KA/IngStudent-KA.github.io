import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const dossier = (nom: string, schema: any) =>
  defineCollection({ loader: glob({ pattern: '*.md', base: `./src/content/${nom}` }), schema });
export const collections = {
  membres: dossier('membres', z.object({ nom: z.string(), poste: z.string(), ordre: z.number(), photo: z.string().optional(), liens: z.array(z.object({ titre: z.string(), url: z.string() })).default([]) })),
  alumni: dossier('alumni', z.object({ nom: z.string(), poste: z.string(), ordre: z.number(), photo: z.string().optional(), liens: z.array(z.object({ titre: z.string(), url: z.string() })).default([]) })),
  projets: dossier('projets', z.object({ titre: z.string(), resume: z.string(), image: z.string(), date: z.coerce.date() })),
  textes: dossier('textes', z.object({photos: z.array(z.object({ image: z.string(), legende: z.string() })).optional(), actif: z.boolean().optional(),fin: z.string().optional(), photo: z.string().optional(), citation: z.string().optional(), auteur: z.string().optional(), chiffres: z.array(z.object({ valeur: z.string(), legende: z.string() })).optional() })),
  partenaires: dossier('partenaires', z.object({ nom: z.string(), logo: z.string(), ordre: z.number() })),
  legal: dossier('legal', z.object({ titre: z.string() })),
};
