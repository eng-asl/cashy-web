// The six approved cards from the Cashy finance foundations pack.
const freeCards = [
  {
    "id": "income-expense-1",
    "topic": "basics",
    "level": 1,
    "prompt": "What is the difference between income and an expense?",
    "answer": "Income is money coming in, such as a salary. An expense is money going out, such as rent or groceries.",
    "promptAr": "ما الفرق بين الدخل والمصروف؟",
    "answerAr": "الدخل هو المال الداخل إليك مثل الراتب، والمصروف هو المال الخارج منك مثل الإيجار أو البقالة.",
    "promptFr": "Quelle est la différence entre un revenu et une dépense ?",
    "answerFr": "Un revenu est de l’argent qui entre, comme un salaire. Une dépense est de l’argent qui sort, comme le loyer ou les courses.",
    "promptDe": "Was ist der Unterschied zwischen Einnahmen und Ausgaben?",
    "answerDe": "Einnahmen sind Geld, das hereinkommt, etwa ein Gehalt. Ausgaben sind Geld, das hinausgeht, etwa Miete oder Lebensmittel."
  },
  {
    "id": "budget-what-1",
    "topic": "basics",
    "level": 1,
    "prompt": "What is a budget?",
    "answer": "A plan for how much you will spend on each kind of expense in a period, usually a month.",
    "promptAr": "ما هي الميزانية؟",
    "answerAr": "خطة لما ستنفقه على كل نوع من المصروفات خلال فترة، غالبًا شهر.",
    "promptFr": "Qu’est-ce qu’un budget ?",
    "answerFr": "Un plan de ce que vous dépenserez pour chaque type de dépense sur une période, en général un mois.",
    "promptDe": "Was ist ein Budget?",
    "answerDe": "Ein Plan, wie viel Sie für jede Art von Ausgabe in einem Zeitraum ausgeben, meist in einem Monat."
  },
  {
    "id": "saving-vs-investing-1",
    "topic": "basics",
    "level": 1,
    "prompt": "How is saving different from investing?",
    "answer": "Saving keeps money safe and easy to reach. Investing buys assets that can grow in value but can also lose value.",
    "promptAr": "ما الفرق بين الادخار والاستثمار؟",
    "answerAr": "الادخار يحفظ المال آمنًا وسهل الوصول. الاستثمار يشتري أصولًا قد ترتفع قيمتها وقد تنخفض أيضًا.",
    "promptFr": "En quoi épargner diffère-t-il d’investir ?",
    "answerFr": "Épargner garde l’argent en sécurité et disponible. Investir achète des actifs qui peuvent prendre de la valeur, mais aussi en perdre.",
    "promptDe": "Wie unterscheidet sich Sparen vom Investieren?",
    "answerDe": "Sparen hält Geld sicher und schnell verfügbar. Investieren kauft Vermögenswerte, die an Wert gewinnen, aber auch verlieren können."
  },
  {
    "id": "interest-what-1",
    "topic": "basics",
    "level": 1,
    "prompt": "What is interest?",
    "answer": "The price of using money: what a bank pays you on a deposit, or what you pay when you borrow.",
    "promptAr": "ما هي الفائدة؟",
    "answerAr": "ثمن استخدام المال: ما يدفعه لك البنك على الوديعة، أو ما تدفعه أنت عند الاقتراض.",
    "promptFr": "Qu’est-ce que l’intérêt ?",
    "answerFr": "Le prix de l’usage de l’argent : ce que la banque vous verse sur un dépôt, ou ce que vous payez quand vous empruntez.",
    "promptDe": "Was sind Zinsen?",
    "answerDe": "Der Preis für die Nutzung von Geld: was die Bank Ihnen für eine Einlage zahlt oder was Sie zahlen, wenn Sie sich Geld leihen."
  },
  {
    "id": "budget-needs-wants-1",
    "topic": "budgeting",
    "prompt": "Why separate needs from wants before setting a budget?",
    "answer": "It protects essential spending first and shows which expenses can be reduced when income changes.",
    "promptAr": "لماذا نفصل الاحتياجات عن الرغبات قبل وضع الميزانية؟",
    "answerAr": "لحماية المصروفات الأساسية أولًا ومعرفة ما يمكن تخفيضه عند تغير الدخل.",
    "level": 1,
    "promptFr": "Pourquoi distinguer besoins et envies avant de fixer un budget ?",
    "answerFr": "Cela protège d’abord les dépenses essentielles et montre quelles dépenses réduire si les revenus changent.",
    "promptDe": "Warum sollte man vor dem Budget Bedürfnisse von Wünschen trennen?",
    "answerDe": "So sind die notwendigen Ausgaben zuerst gesichert, und man sieht, welche Ausgaben sinken können, wenn sich das Einkommen ändert."
  },
  {
    "id": "emergency-fund-1",
    "topic": "safety",
    "prompt": "What problem does an emergency fund solve?",
    "answer": "It covers unexpected essential costs without forcing expensive debt or a rushed investment sale.",
    "promptAr": "ما المشكلة التي يحلها صندوق الطوارئ؟",
    "answerAr": "يغطي التكاليف الأساسية المفاجئة دون الاضطرار لدين مرتفع التكلفة أو بيع استثمار على عجل.",
    "level": 1,
    "promptFr": "Quel problème une épargne de précaution résout-elle ?",
    "answerFr": "Elle couvre les dépenses essentielles imprévues sans recourir à un crédit coûteux ni vendre un placement dans l’urgence.",
    "promptDe": "Welches Problem löst ein Notgroschen?",
    "answerDe": "Er deckt unerwartete notwendige Kosten, ohne teure Schulden oder einen überstürzten Verkauf von Anlagen."
  }
];
