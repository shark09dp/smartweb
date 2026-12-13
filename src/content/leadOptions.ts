export const segmentOptions = [
  { value: "construtoras", label: "Construtora ou engenharia" },
  { value: "arquitetura", label: "Escritório de arquitetura" },
  { value: "gestao-empresarial", label: "Gestão empresarial (serviços, comércio, outros)" },
  { value: "outro", label: "Outro" },
] as const;

export const projectsOptions = ["Nenhuma no momento", "1 a 3", "4 a 10", "11 a 30", "Mais de 30"] as const;
export const usersOptions = ["1 a 3", "4 a 10", "11 a 25", "Mais de 25"] as const;

export type SegmentValue = (typeof segmentOptions)[number]["value"];

export const segmentLabel = (v: string) => segmentOptions.find((s) => s.value === v)?.label ?? v;
