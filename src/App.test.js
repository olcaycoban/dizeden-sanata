import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  sessionStorage.clear();
  localStorage.clear();
});

async function oyunlaraGec() {
  await userEvent.click(screen.getByRole("button", { name: "Oyunlara geç" }));
}

test("şiir etkinliğinin başlığını gösterir", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Mustafa Kemal’in Kağnısı/i })
  ).toBeInTheDocument();
});

test("dört oyun menüden ayrı açılır", async () => {
  render(<App />);
  await oyunlaraGec();
  expect(screen.getByRole("button", { name: /Eşleştir/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Hangi sanat/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Sözcüğü yakala/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Doğru mu/ })).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: /Eşleştir/ }));
  expect(screen.getByRole("heading", { name: /Dizeyi sanatına bağla/ })).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: "Oyunlar" }));
  await userEvent.click(screen.getByRole("button", { name: /Doğru mu/ }));
  expect(screen.getByRole("heading", { name: /İddia bu dizeye uyuyor mu/ })).toBeInTheDocument();
});

test("yanlış yanıtta açıklama dizedeki kanıtı söyler", async () => {
  render(<App />);
  await oyunlaraGec();
  await userEvent.click(screen.getByRole("button", { name: /Hangi sanat/ }));
  await userEvent.click(screen.getByRole("button", { name: "Kişileştirme" }));
  expect(screen.getByText("Kanıt başka.")).toBeInTheDocument();
  expect(screen.getByText(/yanakları elmaya/)).toBeInTheDocument();
});

test("eşleştirmede seçilen dize bir sanata bağlanır", async () => {
  render(<App />);
  await oyunlaraGec();
  await userEvent.click(screen.getByRole("button", { name: /Eşleştir/ }));
  await userEvent.click(screen.getByRole("button", { name: /Elma elmaydı/ }));
  await userEvent.click(screen.getByRole("button", { name: "Benzetme" }));
  expect(screen.getByText("Eşleştir · 1/8 bağlandı")).toBeInTheDocument();
});

test("ad yazılınca puan sınıf sıralamasına eklenir", async () => {
  render(<App />);
  await oyunlaraGec();
  await userEvent.type(screen.getByRole("textbox", { name: "Adın" }), "Elif");
  await userEvent.click(screen.getByRole("button", { name: /Hangi sanat/ }));
  const answers = ["Benzetme", "Kişileştirme", "Kişileştirme", "Benzetme", "Abartma", "Benzetme", "Tezat", "Konuşturma"];
  for (let i = 0; i < answers.length; i += 1) {
    await userEvent.click(screen.getByRole("button", { name: answers[i] }));
    await userEvent.click(
      screen.getByRole("button", {
        name: i === answers.length - 1 ? "Sonucu gör" : "Sonraki dize",
      })
    );
  }
  expect(screen.getByText(/1\. sıradasın/)).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Sıralamayı gör" }));
  expect(screen.getByRole("heading", { name: "Kim önde?" })).toBeInTheDocument();
  expect(screen.getByText("Elif")).toBeInTheDocument();
  expect(screen.getByText(/1 oyun/)).toBeInTheDocument();
});

test("açılışta hoca oyunları ve sanatları anlatır", async () => {
  render(<App />);
  expect(screen.getByText("Hoş geldiniz")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "İleri" }));
  expect(screen.getByText(/Dizeyi doğru söz sanatına bağla/)).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "İleri" }));
  expect(screen.getByRole("heading", { name: "Bu testte beş sanat var" })).toBeInTheDocument();
  expect(screen.getByText(/İnsan dışındaki bir varlık konuşturulur/)).toBeInTheDocument();
});

test("konuşturma da seçenekler arasındadır", async () => {
  render(<App />);
  await oyunlaraGec();
  await userEvent.click(screen.getByRole("button", { name: /Hangi sanat/ }));
  expect(screen.getByRole("button", { name: "Konuşturma" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Tezat" })).toBeInTheDocument();
});

test("doğru cevapta hoca alkışlar", async () => {
  render(<App />);
  await oyunlaraGec();
  expect(screen.getByRole("img", { name: "Hocanın çizimi" })).toBeInTheDocument();
  expect(screen.getByText("Alkış!")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: /Hangi sanat/ }));
  expect(screen.getByText("Doğru bilin, alkış gelsin.")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Benzetme" }));
  expect(screen.getByText("Alkış!")).toBeInTheDocument();
});
