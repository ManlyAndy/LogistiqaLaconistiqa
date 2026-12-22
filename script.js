var modelRules = {
        "micro 11": { allowedDiameters: [10, 20] },
        "micro l": { allowedDiameters: [10, 20] },
        "скрытый strong": { allowedDiameters: [20] }
    };
    window.calculatePackagingWeight = function (packagingResult) {
        let weight = 0;

        for (const key in packagingResult.tubesResult) {
            const count = packagingResult.tubesResult[key];

            const match = key.match(/Ø(\d+)\s\/\s([\d.]+)\sм/);
            if (!match) continue;

            const diameter = Number(match[1]);
            const length = Number(match[2]);

            const tube = tubes.find(
                t => t.diameter === diameter && t.maxLength === length
            );

            if (tube) {
                weight += tube.weight * count;
            }
        }

        weight += packagingResult.boxesCount * BOX_WEIGHT;

        return weight;
    };
    const BOX_WEIGHT = 0.5; 
    let products = [
        { name: "Микро-Л угловой Черный муар (2.5)",
      weight: 0.434,
    type: "tube",
 tubeRules: {
    "10-2.5": 25,
    "20-2.5": 100,
         "20-3.0":100
 }
},
    { name: "Микро-Л угловой Без покрытия (2.5)",
      weight: 0.344,
    type: "tube",
 tubeRules: {
    "10-2.5": 25,
    "20-2.5": 100,
         "20-3.0":100
 }
},
    {name: "Микро 11 мини Чёрный муар (2.0)",
    weight: 0.161,
    type: "tube",
    tubeRules: {
        "10-2.5": 40,
        "20-2.5": 150,
            "20-3.0":150
    }
    },
    {name: "Микро 15 мини Чёрный муар (2.5)",
    weight: 0.174,
    type: "tube",
    tubeRules: {
        "10-2.5": 30,
        "20-2.5": 120,
            "20-3.0":120
    }
    },
    {name: "Микро 15 мини Без покрытия (2.5)",
    weight: 0.154,
    type: "tube",
    tubeRules: {
        "10-2.5": 25,
        "20-2.5": 120,
            "20-3.0":120
    }
    },
    {name: "Микро 19 мини Чёрный муар (2.5)",
    weight: 0.186,
    type: "tube",
    tubeRules: {
        "10-2.5": 25,
        "20-2.5": 120,
            "20-3.0":120
    }
    },
    {name: "Микро-Л угловой Чёрный муар (2.7)",
    weight: 0.421,
    type: "tube",
    tubeRules: {
        "10-2.5": 15,
        "20-2.5": 100,
            "20-3.0":100
    }
    },
    {name: "Микро-Л Макс угловой Без покрытия (2.5)",
    weight: 0.407,
    type: "tube",
    tubeRules: {
        "10-2.5": 15,
        "20-2.5": 100,
            "20-3.0":100
    }
    },
    {name: "Микро-Л Макс угловой Чёрный муар (2.5)",
    weight: 0.457,
    type: "tube",
    tubeRules: {
        "10-2.5": 15,
        "20-2.5": 100,
            "20-3.0":100
    }
    },
    {name: "потолочный Гардина Чёрный муар (3.0)",
    weight: 1.060,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 7,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гардина Без покрытия (3.0)",
    weight: 0.934,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 7,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс классик Без покрытия (3.0)",
    weight: 0.900,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 7,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс классик Чёрный муар (3.0)",
    weight: 1.054,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 7,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс классик нью Без покрытия (3.0)",
    weight: 1.050,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 7,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс классик нью Черный муар (3.0)",
    weight: 1.130,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 7,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс Регуляр Чёрный муар (3.0)",
    weight: 1.068,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс Регуляр Без покрытия (3.0)",
    weight: 0.960,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс Ультра Без покрытия (3.0)",
    weight: 0.960,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс Ультра Чёрный муар (3.0)",
    weight: 1.054,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс Ультра Нью Без покрытия (3.0)",
    weight: 0.800,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс Ультра Нью Чёрный муар (3.0)",
    weight: 1.064,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 35
    }
    },
    {name: "потолочный Гипс Скай Чёрный муар (3.0)",
    weight: 0.950,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 10,
        "20-3.0": 50
    }
    },
     {name: "потолочный Гипс Скай Без покрытия (3.0)",
    weight: 0.870,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 10,
        "20-3.0": 50
    }
    },
    {name: "Скрытый Регуляр Без покрытия (3.0)",
    weight: 0.980,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 35
    }
    },
    {name: "Скрытый Регуляр Чёрный муар (3.0)",
    weight: 1.090,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 35
    }
    },
    {name: "Скрытый Стронг Без покрытия (3.0)",
    weight: 1.090,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 35
    }
    },
    {name: "Скрытый Стронг Чёрный муар (3.0)",
    weight: 1.290,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 35
    }
    },
    {name: "Скрытый Стронг нью Без покрытия (3.0)",
    weight: 1.240,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 35
    }
    },
    {name: "Скрытый Стронг нью Черный муар (3.0)",
    weight: 1.390,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 35
    }
    },
    {name: "Теневой Лайт Дорс Без покрытия (3.0)",
    weight: 0.610,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Лайт Дорс Чёрный муар (3.0)",
    weight: 0.690,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Лайт 41 Без покрытия (3.0)",
    weight: 0.690,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Лайт 41 Чёрный муар (3.0)",
    weight: 0.770,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Регуляр 45 Без покрытия (3.0)",
    weight: 0.518,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Регуляр 45 Без покрытия (2.5)",
    weight: 0.453,
    type: "tube",
    tubeRules: {
        "10-2.5": 12,
        "20-2.5": 70,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Регуляр 45 Чёрный муар (3.0)",
    weight: 0.568,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Лайт Панель Черный анод (3.0)",
    weight: 0.880,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 9,
        "20-3.0": 46
    }
    },
    {name: "Теневой Реверс 36 Чёрный муар (3.0)",
    weight: 0.500,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Реверс 36 Без покрытия (3.0)",
    weight: 0.454,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Реверс мини Без покрытия (3.0)",
    weight: 0.420,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 16,
        "20-3.0": 70
    }
    },
    {name: "Теневой Реверс мини Черный муар (3.0)",
    weight: 0.470,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 16,
        "20-3.0": 70
    }
    },
    {name: "Теневой Реверс Макс Черный муар (3.0)",
    weight: 0.630,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 10,
        "20-3.0": 60
    }
    },
    {name: "Теневой Реверс Макс Без покрытия (3.0)",
    weight: 0.560,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 10,
        "20-3.0": 60
    }
    },
    {name: "Теневой Реверс 2.0 Чёрный муар (3.0)",
    weight: 0.500,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
    {name: "Теневой Реверс 2.0 Без покрытия (3.0)",
    weight: 0.454,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 70
    }
    },
     {name: "Теневой Универсал Гипс Черный анод (3.0)",
    weight: 0.450,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 80
    }
    },
     {name: "Теневой Универсал Панель Черный анод (3.0)",
    weight: 0.500,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 12,
        "20-3.0": 80
    }
    },
    {name: "рейка классик Чёрный муар (3.0)",
    weight: 0.400,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 13,
        "20-3.0": 100
    }
    },
    {name: "рейка классик Без покрытия (3.0)",
    weight: 0.368,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 13,
        "20-3.0": 100
    }
    },
    {name: "рейка Дуал Без покрытия (3.0)",
    weight: 0.240,
    type: "tube",
    tubeRules: {
       "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 15,
        "20-3.0": 100
    }
    },
    {name: "рейка Дуал Чёрный муар (3.0)",
    weight: 0.284,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 15,
        "20-3.0": 100
    }
    },
    {name: "рейка Дуал Без покрытия (3.0)",
    weight: 0.240,
    type: "tube",
    tubeRules: {
       "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 15,
        "20-3.0": 100
    }
    },
    {name: "рейка Дуал мини Черный анод (3.0)",
    weight: 0.190,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 30,
        "20-3.0": 120
    }
    },
    {name: "рейка Дуал мини Черный муар (3.0)",
    weight: 0.220,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 30,
        "20-3.0": 120
    }
    },
    {name: "рейка Микро 3m Чёрный муар (3.0)",
    weight: 1.100,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 25
    }
    },
    {name: "рейка Микро 3m Без покрытия (3.0)",
    weight: 1.000,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 25
    }
    },
      {name: "рейка Лайт Черный анод (3.0)",
    weight: 0.795,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 6,
        "20-3.0": 45
    }
    },
      {name: "рейка Лайт мини Черный анод (3.0)",
    weight: 0.412,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 16,
        "20-3.0": 60
    }
    },
    {name: "Мультилевел классик Без покрытия (3.0)",
    weight: 0.680,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 50
    }
    },
    {name: "Мультилевел классик Чёрный муар (3.0)",
    weight: 0.680,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 50
    }
    },
    {name: "Мультилевел классик Нью Чёрный муар (3.0)",
    weight: 0.690,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 50
    }
    },
    {name: "Мультилевел классик Нью Без покрытия (3.0)",
    weight: 0.690,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 5,
        "20-3.0": 50
    }
    },
    {name: "Мультилевел Дуал Чёрный муар (3.0)",
    weight: 1.050,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 4,
        "20-3.0": 50
    }
    },
    {name: "Мультилевел Дуал без покрытия (3.0)",
    weight: 1.010,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 4,
        "20-3.0": 50
    }
    },
    {name: "Мультилевел Струк без покрытия (3.0)",
    weight: 1.140,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 8,
        "20-3.0": 70
    }
        },
    {name: "Мультилевел Струк черный муар (3.0)",
    weight: 1.200,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 8,
        "20-3.0": 70
    }
        },
    {name: "Новел мини черный муар (3.0)",
    weight: 0.418,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 40,
        "20-3.0": 100
    }
    },
    {name: "Новел мини без покрытия (3.0)",
    weight: 0.368,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 40,
        "20-3.0": 100
    }
    },
    {name: "Новел Регуляр черный муар (3.0)",
    weight: 0.600,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 15,
        "20-3.0": 70
    }
         },
    {name: "Новел Регуляр без покрытия (3.0)",
    weight: 0.550,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 15,
        "20-3.0": 70
    }
         },
    {name: "Новел Макс черный муар (3.0)",
    weight: 1.050,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 36
    }
         },
    {name: "Новел Макс без покрытия (3.0)",
    weight: 1.000,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 36
    }
    },
    {name: "Рассеиватель белый матовый 3 м. (3.0)",
    weight: 0.100,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 30,
        "20-3.0": 200
    }
    },
    {name: "Рассеиватель Чёрный матовый 3 м. (3.0)",
    weight: 0.100,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 30,
        "20-3.0": 200
    }
    },
    {name: "Рассеиватель SM белый матовый 3 м. (3.0)",
    weight: 0.100,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 30,
        "20-3.0": 200
    }
    },
    {name: "Рассеиватель Жесткий белый 2м. (2.0)",
    weight: 0.100,
    type: "tube",
    tubeRules: {
        "10-2.5": 30,
        "20-2.5": 200,
        "10-3.0": 30,
        "20-3.0": 200
    }
    },
    {name: "Рассеиватель Мягкий белый 2м. (2.0)",
    weight: 0.100,
    type: "tube",
    tubeRules: {
        "10-2.5": 30,
        "20-2.5": 200,
        "10-3.0": 30,
        "20-3.0": 200
    }
    },
    {name: "Вставка 80 (3.0)",
    weight: 0.200,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 24
    }
    },
    {name: "Вставка 100 (3.0)",
    weight: 0.200,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 24
    }
    },
    {name: "Вставка 80 (2.0)",
    weight: 0.150,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 24
    }
    },
    {name: "Вставка 100 (2.0)",
    weight: 0.150,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 0,
        "20-3.0": 24
    }
    },
{name: "Защёлка DUAL mini Чёрный анод. (3.0)",
    weight: 0.130,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 25,
        "20-3.0": 100
    }
    },
{name: "Защёлка LIGHT mini Чёрный анод. (3.0)",
    weight: 0.210,
    type: "tube",
    tubeRules: {
        "10-2.5": 0,
        "20-2.5": 0,
        "10-3.0": 15,
        "20-3.0": 100
    }
    },
    { name: "Реклама S",
      weight: 0.3,
    type: "box",
},
    { name: "Реклама M",
      weight: 0.4,
    type: "box",
},
    { name: "Реклама Л",
      weight: 0.5,
    type: "box",
},
    { name: "Реклама Бостон",
      weight: 0.5,
    type: "box",
},
    { name: "Реклама Манхеттан",
      weight: 0.5,
    type: "box",
},

];
const tubes = [
    {
        diameter: 10,
        maxLength: 2.0,
        maxItems: 20,
        weight: 4.0
    },
    {
        diameter: 10,
        maxLength: 2.5,
        maxItems: 20,
        weight: 5.0
    },
    {
        diameter: 10,
        maxLength: 3.0,
        maxItems: 15,
        weight: 6.0
    },
    {
        diameter: 20,
        maxLength: 3.0,
        maxItems: 10,
        weight: 8.5
    },
     {
        diameter: 20,
        maxLength: 2.0,
        maxItems: 10,
        weight: 5.0
    },
     {
        diameter: 20,
        maxLength: 2.5,
        maxItems: 10,
        weight: 7.0
    }
];

const addButton = document.getElementById("addRow");
const itemsDiv = document.getElementById("items");

// Добавляем крестик всем строкам, где его ещё нет (в т.ч. самой первой, статической)
document.querySelectorAll(".item").forEach(row => {
    if (!row.querySelector(".removeRow")) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "removeRow";
        btn.title = "Удалить строку";
        btn.textContent = "×";
        row.appendChild(btn);
    }
});

addButton.addEventListener("click", () => {
    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
        <div class="autocomplete">
            <input type="text" placeholder="Название товара">
            <div class="list"></div>
        </div>
        <input type="number" placeholder="шт" min="1">
        <button type="button" class="removeRow" title="Удалить строку">×</button>
    `;

    itemsDiv.appendChild(div);
});

// Удаление конкретной строки по клику на крестик
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("removeRow")) {
        const row = e.target.closest(".item");
        if (row) row.remove();
    }
});

document.addEventListener("input", function (e) {
    if (e.target.type !== "text") return;

    const input = e.target;
    const list = input.nextElementSibling;
    const value = input.value.toLowerCase().replace(/ё/g, "е").trim();

    list.innerHTML = "";

    if (!value) return;

    const words = value.split(/\s+/).filter(Boolean);

    let shown = 0;
    products.forEach(product => {
        const name = product.name.toLowerCase().replace(/ё/g, "е");
        const matchesAll = words.every(word => name.includes(word));

        if (matchesAll && shown < 5) {
            const div = document.createElement("div");
            div.textContent = product.name;
            div.classList.add("suggestion-item");
            div.style.cursor = "pointer";

            div.onclick = () => {
                input.value = product.name;
                list.innerHTML = "";
            };

            list.appendChild(div);
            shown++;
        }
    });
});

const resultText = document.getElementById("resultText");

document.getElementById("total").addEventListener("click", () => {

    const rows = document.querySelectorAll(".item");
    if (!rows.length) {
        alert("Добавьте хотя бы один товар");
        return;
    }

    const orderItems = [];

    rows.forEach(row => {
        const nameInput = row.querySelector('input[type="text"]');
        const qtyInput = row.querySelector('input[type="number"]');

        if (!nameInput || !qtyInput) return;

        const name = nameInput.value.trim();
        const qty = Number(qtyInput.value);

        if (!name || qty <= 0) return;

        orderItems.push({ name, qty });
    });

    if (!orderItems.length) {
        alert("Заполните корректно хотя бы одну строку");
        return;
    }

    // === РАСЧЁТ ===
    const result = calculatePackaging(orderItems);

    // === ВЫВОД ===
    let variantsHtml = "";

    if (result.tubeCombos && result.tubeCombos.length) {
        variantsHtml = result.tubeCombos
            .map(combo => {
                let lines = "";
                if (combo.diameterPart) {
                    lines += `<p>${combo.diameterPart}</p>`;
                }
                lines += `<p>Вес товара: ${combo.productsWeight.toFixed(2)} кг</p>`;
                lines += `<p>Вес упаковки: ${combo.packagingWeight.toFixed(2)} кг</p>`;
                lines += `<p>Общий вес: ${combo.totalWeight.toFixed(2)} кг</p>`;
                return lines;
            })
            .join('<p>или</p>');
    }

    const resultText = document.getElementById("resultText");

    resultText.innerHTML = `
        ${variantsHtml ? `<p><strong>Возможные варианты упаковки:</strong></p>${variantsHtml}` : ""}
    `;

    document.getElementById("resultModal").classList.remove("hidden");
});

const closeBtn = document.getElementById("close");
const resultModal = document.getElementById("resultModal");

if (closeBtn && resultModal) {
    closeBtn.addEventListener("click", () => {
        resultModal.classList.add("hidden");
    });
}
const resetBtn = document.getElementById("reset");
if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        const items = document.getElementById("items");
        if (items) items.innerHTML = "";
       if (resultModal) resultModal.classList.add("hidden")
    });
}

// ===== ФОНОВАЯ МУЗЫКА =====
const musicToggle = document.getElementById("musicToggle");

if (musicToggle) {
    const playlist = [
        "Audio/space-atmosphere.mp3",
        "Audio/adrift-surging.mp3",
        "Audio/far-from-home.mp3",
        "Audio/ambient-pads-loop.mp3",
        "Audio/spring-forest.mp3",
        "Audio/fluorescent-forest.mp3"
    ];

    // перемешиваем плейлист (Fisher-Yates)
    function shuffle(array) {
        const arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    let queue = shuffle(playlist);
    let trackIndex = 0;

    const audio = new Audio();
    audio.volume = 0.45;

    const iconEl = musicToggle.querySelector(".icon");
    const labelEl = musicToggle.querySelector(".label");

    function loadTrack(index) {
        audio.src = queue[index];
    }

    function playNext() {
        trackIndex++;
        if (trackIndex >= queue.length) {
            queue = shuffle(playlist);
            trackIndex = 0;
        }
        loadTrack(trackIndex);
        audio.play().catch(() => {});
    }

    audio.addEventListener("ended", playNext);

    loadTrack(trackIndex);

    let isPlaying = false;

    musicToggle.addEventListener("click", () => {
        if (!isPlaying) {
            audio.play().catch(() => {});
            isPlaying = true;
            iconEl.textContent = "⏸";
            labelEl.textContent = "Пауза";
        } else {
            audio.pause();
            isPlaying = false;
            iconEl.textContent = "▶";
            labelEl.textContent = "Музыка";
        }
    });
}

function getLengthFromName(name) {
    let match = name.match(/\(([\d.,]+)\s*м\)/i);

    if (!match) {
        match = name.match(/\(([\d.,]+)\)/);
    }

    if (!match) return null;

    const length = Number(match[1].replace(',', '.'));
    return isNaN(length) ? null : length;

}
       function normalizeName(str) {
    return str
        .toLowerCase()
        .replace(/-/g, " ")
        .replace(/\s+/g, " ")
        .trim();
       }
function selectTube(productName) {
    const product = products.find(p => p.name === productName);
    if (!product || product.type.toLowerCase() !== "tube") return null;

    const length = getLengthFromName(product.name);
    if (!length) return null; 
    const possible = [];

    for (const key in product.tubeRules) {
        const [diameter, tubeLength] = key.split("-").map(Number);

        if (tubeLength >= length) {
            possible.push({
                diameter,
                length: tubeLength,
                maxItems: product.tubeRules[key]
            });
        }
    }

    if (possible.length === 0) return null;
    possible.sort((a, b) => {
        if (a.diameter !== b.diameter) return a.diameter - b.diameter;
        return a.length - b.length;
    });

    return possible[0];
}
function pluralTubes(n) {
    const mod100 = Math.abs(n) % 100;
    const mod10 = mod100 % 10;
    if (mod100 > 10 && mod100 < 20) return "туб";
    if (mod10 === 1) return "туба";
    if (mod10 >= 2 && mod10 <= 4) return "тубы";
    return "туб";
}

function calculatePackaging(orderItems) {
    let totalPlaces = 0;
    let tubesResult = {};
    let boxesCount = 0;
    let productsWeight = 0;
const groupOptionsList = [];

const tubeGroups = {};
const allTubeItems = []; // все "тубные" позиции заказа, без разбивки по длине

    orderItems.forEach(item => {
        const product = products.find(p => p.name === item.name);
        if (!product) return;

        productsWeight += (product.weight || 0) * item.qty;

        if (product.type === "box") {
    const boxes = Math.ceil(item.qty / 3);
    boxesCount += boxes;
    totalPlaces += boxes;
    return;
};

const length = getLengthFromName(product.name);
if (!length) return;

allTubeItems.push({ product, qty: item.qty });

// группируем по длине
if (!tubeGroups[length]) {
    tubeGroups[length] = [];
}

tubeGroups[length].push({
    product,
    qty: item.qty
});
});
// === РАСЧЁТ ТУБ С МУЛЬТИСБОРКОЙ ===
for (const length in tubeGroups) {
    const items = tubeGroups[length];

    // делим товары на "жёсткие" (подходит только один диаметр)
    // и "гибкие" (подходит несколько диаметров).
    // Считаем не количество мест, а ДОЛЮ занятого места в тубе
    // (qty / maxItems), чтобы товары с разной вместимостью могли
    // честно делить одну и ту же тубу, а не каждый округляться отдельно.
    const forcedFractions = {};   // diameter -> суммарная доля
    const flexibleFractions = {}; // diameter -> суммарная доля (если бы ВСЕ гибкие товары поехали в этот диаметр)

    items.forEach(({ product, qty }) => {
        // на один и тот же диаметр может быть несколько подходящих
        // правил (например "20-2.5" и "20-3.0") — берём самое
        // выгодное (наибольшую вместимость) для этого диаметра,
        // а не считаем его дважды
        const bestMaxItemsByDiameter = {};

        for (const ruleKey in product.tubeRules) {
            const [diameter, tubeLength] = ruleKey.split("-").map(Number);
            if (tubeLength < length) continue;

            const maxItems = product.tubeRules[ruleKey];
            if (!maxItems || maxItems <= 0) continue;

            if (!bestMaxItemsByDiameter[diameter] || maxItems > bestMaxItemsByDiameter[diameter]) {
                bestMaxItemsByDiameter[diameter] = maxItems;
            }
        }

        const validDiameters = Object.keys(bestMaxItemsByDiameter).map(d => ({
            diameter: Number(d),
            maxItems: bestMaxItemsByDiameter[d]
        }));

        if (validDiameters.length === 0) return;

        if (validDiameters.length === 1) {
            // жёстко привязан к одному диаметру — участвует в любом варианте
            const { diameter, maxItems } = validDiameters[0];
            forcedFractions[diameter] = (forcedFractions[diameter] || 0) + qty / maxItems;
        } else {
            // гибкий — может ехать в любой из этих диаметров
            validDiameters.forEach(({ diameter, maxItems }) => {
                flexibleFractions[diameter] = (flexibleFractions[diameter] || 0) + qty / maxItems;
            });
        }
    });

    const flexibleDiameters = Object.keys(flexibleFractions);
    const flexibleOptions = flexibleDiameters.length
        ? flexibleDiameters.map(d => ({ diameter: Number(d) }))
        : [null];

    // каждый вариант = жёсткие доли (всегда) + доля одного из гибких вариантов,
    // и только теперь, после сложения долей по одному диаметру, округляем вверх
    const groupOptions = flexibleOptions.map(flexOpt => {
        const mergedFractions = {};
        for (const d in forcedFractions) mergedFractions[d] = forcedFractions[d];
        if (flexOpt) {
            mergedFractions[flexOpt.diameter] =
                (mergedFractions[flexOpt.diameter] || 0) + flexibleFractions[flexOpt.diameter];
        }
        return Object.keys(mergedFractions).map(d => ({
            diameter: Number(d),
            length: Number(length),
            places: Math.ceil(mergedFractions[d])
        }));
    });

    groupOptionsList.push(groupOptions);

    // выбираем минимальный по суммарному числу мест вариант
    const bestOption = groupOptions
        .map(opt => ({
            opt,
            totalForOption: opt.reduce((sum, e) => sum + e.places, 0)
        }))
        .sort((a, b) => a.totalForOption - b.totalForOption)[0].opt;

    bestOption.forEach(e => {
        totalPlaces += e.places;
        const key = `Ø${e.diameter} / ${length} м`;
        tubesResult[key] = (tubesResult[key] || 0) + e.places;
    });
}

    // === СТРОИМ РЕАЛЬНЫЕ КОМБИНАЦИИ ПО ВСЕМУ ЗАКАЗУ ===
    // (один вариант из каждой группы длины, каждый вариант уже включает
    // и жёстко привязанные, и выбранные гибкие диаметры для этой длины)
    const combos = groupOptionsList.reduce((acc, options) => {
        const res = [];
        acc.forEach(partial => {
            options.forEach(opt => {
                res.push([...partial, opt]);
            });
        });
        return res;
    }, [[]]);

    const seenCombos = new Set();
    const tubeCombos = [];

    combos.forEach(combo => {
        const flatEntries = combo.flat();
        const byDiameter = {};
        let packagingWeightForCombo = 0;

        flatEntries.forEach(opt => {
            byDiameter[opt.diameter] = (byDiameter[opt.diameter] || 0) + opt.places;

            const tube = tubes.find(
                t => t.diameter === opt.diameter && t.maxLength === opt.length
            );
            if (tube) {
                packagingWeightForCombo += tube.weight * opt.places;
            }
        });

        packagingWeightForCombo += boxesCount * BOX_WEIGHT;

        const entries = Object.keys(byDiameter)
            .map(Number)
            .sort((a, b) => a - b)
            .map(d => ({ diameter: d, places: byDiameter[d] }));

        const comboKey = entries.map(e => `${e.diameter}:${e.places}`).join(",");
        if (seenCombos.has(comboKey)) return;
        seenCombos.add(comboKey);

        const diameterPart = entries
            .map(e => `Ø${e.diameter} — ${e.places} ${pluralTubes(e.places)}`)
            .join(" + ");

        const totalWeightForCombo = packagingWeightForCombo + productsWeight;


        tubeCombos.push({
            diameterPart,
            packagingWeight: packagingWeightForCombo,
            productsWeight,
            totalWeight: totalWeightForCombo,
            totalTubes: entries.reduce((sum, e) => sum + e.places, 0)
        });
    });

    // === ДОПОЛНИТЕЛЬНО: если весь заказ целиком помещается в ОДИН
    // и тот же тип трубы (один диаметр + одна длина трубы), пусть
    // такой вариант тоже появится в списке ===
    if (allTubeItems.length > 1) {
        const candidateKeys = new Set();
        allTubeItems.forEach(({ product }) => {
            for (const key in product.tubeRules) {
                if (product.tubeRules[key] > 0) candidateKeys.add(key);
            }
        });

        candidateKeys.forEach(pairKey => {
            const [diameter, tubeLength] = pairKey.split("-").map(Number);
            let totalFraction = 0;
            let allFit = true;

            allTubeItems.forEach(({ product, qty }) => {
                const maxItems = product.tubeRules[pairKey];
                if (!maxItems || maxItems <= 0) {
                    allFit = false;
                    return;
                }
                totalFraction += qty / maxItems;
            });

            if (!allFit) return;

            const places = Math.ceil(totalFraction);
            const tube = tubes.find(t => t.diameter === diameter && t.maxLength === tubeLength);
            const packagingWeightForCombo =
                (tube ? tube.weight * places : 0) + boxesCount * BOX_WEIGHT;

            const comboKey = `${diameter}:${places}`;
            if (seenCombos.has(comboKey)) return;
            seenCombos.add(comboKey);

            const diameterPart = `Ø${diameter} — ${places} ${pluralTubes(places)}`;
            const totalWeightForCombo = packagingWeightForCombo + productsWeight;

            tubeCombos.push({
                diameterPart,
                packagingWeight: packagingWeightForCombo,
                productsWeight,
                totalWeight: totalWeightForCombo,
                totalTubes: places
            });
        });
    }

    tubeCombos.sort((a, b) => a.totalTubes - b.totalTubes);

    return {
        totalPlaces,
        tubesResult,
        boxesCount,
        tubeCombos,
        productsWeight
    };
}

const starsContainer = document.getElementById("stars");

function createStar() {
    const star = document.createElement("div");
    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 2 + 1;
    star.style.width = size + "px";
    star.style.height = size + "px";

    starsContainer.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 4000);
}

// каждые 200 мс появляется новая звезда
setInterval(createStar, 40);
function createShootingStar() {
    const star = document.createElement("div");
    star.className = "shooting-star";

    star.style.left = (20 + Math.random() * 50) + "%";
    star.style.top = (Math.random() * 25) + "%";

    starsContainer.appendChild(star);

    setTimeout(() => star.remove(), 1700);
}

function scheduleShootingStar() {
    const delay = 15000 + Math.random() * 15000; // раз в 15–30 секунд
    setTimeout(() => {
        createShootingStar();
        scheduleShootingStar();
    }, delay);
}

scheduleShootingStar();

function updateTime() {
    const now = new Date();

    const moscowTime = now.toLocaleTimeString("ru-RU", {
        timeZone: "Europe/Moscow",
        hour: "2-digit",
        minute: "2-digit"
    });

    const vladivostokTime = now.toLocaleTimeString("ru-RU", {
        timeZone: "Asia/Vladivostok",
        hour: "2-digit",
        minute: "2-digit"
    });

    document.getElementById("moscowTime").textContent =
        `Москва — ${moscowTime}`;

    document.getElementById("vladivostokTime").textContent =
        `Владивосток — ${vladivostokTime}`;
}

updateTime();
setInterval(updateTime, 1000);


// ===== СПИСОК ТОВАРОВ (КАТАЛОГ ПО КАТЕГОРИЯМ) =====
(function () {
    const openBtn = document.getElementById("openCatalog");
    const closeBtn = document.getElementById("closeCatalog");
    const catalogModal = document.getElementById("catalogModal");
    const treeContainer = document.getElementById("catalogTree");
    if (!openBtn || !closeBtn || !catalogModal || !treeContainer) return;

    function extractLeadingNumber(name) {
        const withoutLength = name.replace(/\([^)]*\)\s*$/, "").trim();
        const match = withoutLength.match(/\d+([.,]\d+)?/);
        return match ? parseFloat(match[0].replace(",", ".")) : Infinity;
    }

    function addRowWithProduct(name) {
        const rows = document.querySelectorAll(".item");
        const lastRow = rows[rows.length - 1];
        const lastInput = lastRow ? lastRow.querySelector('input[type="text"]') : null;

        let targetRow;
        if (lastInput && !lastInput.value.trim()) {
            targetRow = lastRow;
        } else {
            addButton.click();
            const newRows = document.querySelectorAll(".item");
            targetRow = newRows[newRows.length - 1];
        }

        const textInput = targetRow.querySelector('input[type="text"]');
        const qtyInput = targetRow.querySelector('input[type="number"]');
        if (textInput) textInput.value = name;
        if (qtyInput) qtyInput.focus();
    }

    function buildTree() {
        const categories = {};

        products.forEach(product => {
            const firstWord = product.name.trim().split(/\s+/)[0];
            if (!categories[firstWord]) categories[firstWord] = [];
            categories[firstWord].push(product.name);
        });

        const categoryNames = Object.keys(categories).sort((a, b) => a.localeCompare(b, "ru"));

        treeContainer.innerHTML = "";

        categoryNames.forEach(catName => {
            const items = categories[catName].slice().sort((a, b) => {
                const numA = extractLeadingNumber(a);
                const numB = extractLeadingNumber(b);
                if (numA !== numB) return numA - numB;
                return a.localeCompare(b, "ru");
            });

            const catDiv = document.createElement("div");
            catDiv.className = "catalog-category";

            const header = document.createElement("div");
            header.className = "catalog-category-header";
            header.innerHTML = `<span class="catalog-arrow">▸</span><span>${catName} (${items.length})</span>`;
            header.addEventListener("click", () => {
                catDiv.classList.toggle("open");
            });

            const itemsWrap = document.createElement("div");
            itemsWrap.className = "catalog-items";

            items.forEach(name => {
                const itemDiv = document.createElement("div");
                itemDiv.className = "catalog-item";
                itemDiv.textContent = name;
                itemDiv.addEventListener("click", () => {
                    addRowWithProduct(name);
                    catalogModal.classList.add("hidden");
                });
                itemsWrap.appendChild(itemDiv);
            });

            catDiv.appendChild(header);
            catDiv.appendChild(itemsWrap);
            treeContainer.appendChild(catDiv);
        });
    }

    openBtn.addEventListener("click", () => {
        buildTree();
        catalogModal.classList.remove("hidden");
    });

    closeBtn.addEventListener("click", () => {
        catalogModal.classList.add("hidden");
    });

    catalogModal.addEventListener("click", (e) => {
        if (e.target === catalogModal) catalogModal.classList.add("hidden");
    });
})();
