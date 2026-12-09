import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  sessionStorage.clear();
});

test("şiir etkinliğinin başlığını gösterir", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Mustafa Kemal’in Kağnısı/i })
  ).toBeInTheDocument();
});

test("yanlış yanıtta açıklama dizedeki kanıtı söyler", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Doğrudan ölçmeye geç" }));
  await userEvent.click(screen.getByRole("button", { name: "Kişileştirme" }));
  expect(screen.getByText("Kanıt başka.")).toBeInTheDocument();
  expect(screen.getByText(/yanakları elmaya/)).toBeInTheDocument();
});

test("doğru yanıtlar karnede tam puan olur", async () => {
  render(<App />);
  await userEvent.type(screen.getByRole("textbox", { name: "Adın" }), "Elif");
  await userEvent.click(screen.getByRole("button", { name: "Doğrudan ölçmeye geç" }));

  const quizAnswers = [
    "Benzetme",
    "Kişileştirme",
    "Kişileştirme",
    "Benzetme",
    "Abartma",
    "Bu sanatlardan biri yok",
  ];
  for (let i = 0; i < quizAnswers.length; i += 1) {
    await userEvent.click(screen.getByRole("button", { name: quizAnswers[i] }));
    await userEvent.click(
      screen.getByRole("button", {
        name: i === quizAnswers.length - 1 ? "Kanıt istasyonuna geç" : "Sonraki dize",
      })
    );
  }

  const evidencePicks = [
    ["gülümserdi"],
    ["gibiydi"],
    ["yürek kadar."],
    ["İnliyordu", "yasla."],
    ["Elma", "üzüm"],
  ];
  for (let i = 0; i < evidencePicks.length; i += 1) {
    for (const word of evidencePicks[i]) {
      await userEvent.click(screen.getByRole("button", { name: word }));
    }
    await userEvent.click(screen.getByRole("button", { name: "Kontrol et" }));
    await userEvent.click(
      screen.getByRole("button", {
        name: i === evidencePicks.length - 1 ? "Gerekçe istasyonuna geç" : "Sonraki dize",
      })
    );
  }

  const whyAnswers = [
    "Kağnının gıcırtıları, uzak cephelerin acısına benzetilmiştir.",
    "Göz gerçekte yürek kadar büyümez; Kocabaş’ın acısı olduğundan büyük gösterilmiştir.",
    "“Gülümserdi” insana özgüdür ve bu eylem toprağa verilmiştir.",
    "“Sankim” sanki anlamındadır; Elif, ince elif harfine benzetilerek uzayıp incelir.",
    "Yalvaran Elif’tir. Kocabaş insan dışı bir varlık olduğu hâlde söz söylemez.",
  ];
  for (let i = 0; i < whyAnswers.length; i += 1) {
    await userEvent.click(screen.getByRole("button", { name: whyAnswers[i] }));
    await userEvent.click(
      screen.getByRole("button", {
        name: i === whyAnswers.length - 1 ? "Ayırt etme istasyonuna geç" : "Sonraki dize",
      })
    );
  }

  const spotAnswers = ["Yanlış", "Yanlış", "Doğru", "Yanlış", "Doğru", "Doğru"];
  for (let i = 0; i < spotAnswers.length; i += 1) {
    await userEvent.click(screen.getByRole("button", { name: spotAnswers[i] }));
    await userEvent.click(
      screen.getByRole("button", {
        name: i === spotAnswers.length - 1 ? "Karneni gör" : "Sonraki dize",
      })
    );
  }

  expect(screen.getByRole("heading", { name: /Elif, dizeler konuştu/ })).toBeInTheDocument();
  expect(screen.getByText("%100")).toBeInTheDocument();
  expect(screen.getByText("Konuşturma")).toBeInTheDocument();
});
