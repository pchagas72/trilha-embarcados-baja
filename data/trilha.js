// Grade Curricular — Programa de Formação em Eletrônica Embarcada (Mangue Baja)
// Estrutura: Teoria | Prática | Avaliação Final + Playlists YouTube

window.TRILHA_DATA = {
  fases: [
    {
      id: "fase-1",
      sigla: "Fase 1",
      titulo: "Fundamentos e Engenharia de Software",
      descricao: "Ambiente de desenvolvimento, Python para análise de dados, linguagem C em baixo nível, norma MISRA-C e arquitetura de firmware."
    },
    {
      id: "fase-2",
      sigla: "Fase 2",
      titulo: "Hardware, Chicote e Sensoriamento",
      descricao: "Eletrônica aplicada, instrumentação de bancada, chicotes automotivos, calibração e filtragem digital."
    },
    {
      id: "fase-3",
      sigla: "Fase 3",
      titulo: "Microcontroladores e Rede CAN",
      descricao: "Desenvolvimento em STM32 (FCU, RCU e RAU) e comunicação veicular no barramento CAN a 500 kbit/s."
    },
    {
      id: "fase-4",
      sigla: "Fase 4",
      titulo: "ESP32, Telemetria e Validação",
      descricao: "Firmware ESP-IDF (RTU e Volante), telemetria LoRa/MQTT, datalogger SD e análise de dados em pista."
    }
  ],

  modulos: [
    {
      id: "mod-01",
      numero: "01",
      faseId: "fase-1",
      titulo: "Ambiente Embarcado, Git e Python para Análise de Dados",
      teoria: {
        descricao: "Versionamento com Git, ambiente Linux/CLI, compilação cruzada (arm-none-eabi-gcc, Makefile, ESP-IDF) e programação em Python voltada à análise e visualização de dados de engenharia.",
        topicos: [
          "Fluxo Git: branches, commits semânticos e revisão de código",
          "Compilação cruzada, Makefiles, CMake/ESP-IDF e scripts da equipe",
          "Python para análise de dados: leitura de CSV/binários, NumPy, Pandas e Matplotlib"
        ]
      },
      pratica: {
        descricao: "Configurar o ambiente local completo (Git, toolchain ARM, ESP-IDF e Python), compilar um projeto STM32/ESP32 e criar um script em Python para carregar, filtrar e plotar dados de um log CSV."
      },
      testeFinal: {
        descricao: "Estruturar um repositório técnico documentado contendo um script de análise de dados em Python (estatísticas e gráficos a partir de logs da equipe) com histórico de commits padronizado."
      },
      referenciasCodigo: [
        "Mangue-Baja-Nacional-2027/firmware/aquisição/RAU/Makefile",
        "Mangue-Baja-Regional-2026/scripts/calibracao.py",
        "Mangue-Baja-Nacional-2027/relatorio_e_apresentacoes/materiais_extras/nyquist.py"
      ],
      playlists: []
    },
    {
      id: "mod-02",
      numero: "02",
      faseId: "fase-1",
      titulo: "Linguagem C em Baixo Nível e Algoritmos",
      teoria: {
        descricao: "Fundamentos de C para embarcados: tipos de largura fixa (stdint.h), ponteiros, structs, operações bit-a-bit, modularização (.h/.c), estruturas de dados e algoritmos.",
        topicos: [
          "Ponteiros, structs, bitmasks, shifts e endianness",
          "Alocação estática, buffers circulares e filas",
          "Algoritmos essenciais: busca binária e busca em grafos (A*)"
        ]
      },
      pratica: {
        descricao: "Desenvolver uma aplicação interativa em C (ex.: jogo em terminal) aplicando modularização em headers, structs, gerenciamento de memória e algoritmos clássicos (busca binária e A*)."
      },
      testeFinal: {
        descricao: "Desenvolvimento e validação integrada do firmware da ECU de aquisição dianteira (FCU) em bancada, com acompanhamento técnico."
      },
      referenciasCodigo: [
        "Mangue-Baja-Regional-2026/ECUs/aquisicao/VMU_Center/Core/Src/main.c",
        "Rear-Transmission-Unit/shared/telemetry_packets.h"
      ],
      playlists: []
    },
    {
      id: "mod-03",
      numero: "03",
      faseId: "fase-1",
      titulo: "Norma MISRA-C e Arquitetura de Firmware (FSM)",
      teoria: {
        descricao: "Diretrizes MISRA-C para software automotivo crítico, máquinas de estados finitas (BOOT, SELF_CHECK, RUNNING, ERROR, DOWN), integridade por CRC-8/ATM e tratamento de falhas.",
        topicos: [
          "Regras fundamentais da MISRA-C e programação defensiva",
          "Máquinas de Estados Finitas (FSM) e operação em modo degradado",
          "Pacotes binários packed, CRC-8/ATM, timeouts e sinalização SNA/DTC"
        ]
      },
      pratica: {
        descricao: "Implementar um simulador em C da ECU dianteira (FCU) em conformidade com as diretrizes MISRA-C, contemplando máquina de estados e tratamento de falhas."
      },
      testeFinal: {
        descricao: "Desenvolver uma ferramenta de verificação estática/auxiliar para apoiar os membros da equipe na validação de conformidade MISRA-C nos firmwares do protótipo."
      },
      referenciasCodigo: [
        "Mangue-Baja-Regional-2026/ECUs/aquisicao/VMU_Center/Core/Src/state_machine.c",
        "Rear-Transmission-Unit/main/system_fsm.c"
      ],
      playlists: []
    },
    {
      id: "mod-04",
      numero: "04",
      faseId: "fase-2",
      titulo: "Eletrônica Aplicada, Bancada e Esquemáticos",
      teoria: {
        descricao: "Análise de circuitos embarcados (divisores resistivos, pull-up/pull-down, filtros RC, proteção elétrica), leitura de datasheets/esquemáticos das PCBs e instrumentação de bancada.",
        topicos: [
          "Condicionamento de sinais, proteção de entradas e regulação de tensão",
          "Leitura de datasheets e esquemáticos das placas da equipe (mangue-pcbajas)",
          "Operação segura de fonte de bancada, multímetro e osciloscópio"
        ]
      },
      pratica: {
        descricao: "Analisar o esquemático de uma placa de aquisição (FCU ou RAU) e realizar medições de bancada (alimentação, divisor de tensão e sinais digitais) registrando os resultados."
      },
      testeFinal: {
        descricao: "Elaborar um relatório de diagnóstico e validação elétrica de uma placa do protótipo, identificando pontos de teste, tolerâncias e eventuais falhas de hardware."
      },
      referenciasCodigo: [
        "Mangue-Baja-Nacional-2027/placas_nacional/mangue-pcbajas/",
        "Mangue-Baja-Nacional-2027/temp/diagnostico_placas_mangue.md"
      ],
      playlists: []
    },
    {
      id: "mod-05",
      numero: "05",
      faseId: "fase-2",
      titulo: "Chicotes Automotivos e Integração Elétrica",
      teoria: {
        descricao: "Importância da eletrônica embarcada em projetos mecânicos, distribuição de energia (12 V / 5 V / 3V3), aterramento comum, imunidade a ruído, par trançado e terminação CAN 120 Ω.",
        topicos: [
          "Papel da eletrônica embarcada na confiabilidade e desempenho veicular",
          "Topologia de alimentação, referenciamento de GND e proteção mecânica",
          "Especificação de conectores, bitolas, roteamento e gabarito de montagem"
        ]
      },
      pratica: {
        descricao: "Elaborar o diagrama completo do chicote atual do protótipo (em ferramenta digital ou desenho técnico), mapeando alimentação, aterramento, sensores e barramento CAN."
      },
      testeFinal: {
        descricao: "Documentar integralmente o chicote do Nacional 2027, incluindo planilha de fiação, pinagem por conector, diagrama elétrico e critérios de validação em bancada."
      },
      referenciasCodigo: [
        "Mangue-Baja-Regional-2026/documentos/Harness Database.pdf",
        "Mangue-Baja-Regional-2026/documentos/Diagrama da eletrônica.drawio.svg"
      ],
      playlists: []
    },
    {
      id: "mod-06",
      numero: "06",
      faseId: "fase-2",
      titulo: "Sensoriamento, Calibração e Filtragem Digital",
      teoria: {
        descricao: "Princípios de transdutores automotivos, interfaces (ADC, EXTI, I²C, UART), critério de Nyquist, calibração por referência (calibracao.py) e filtros digitais (EMA, Kalman, GPS).",
        topicos: [
          "Sensores do veículo: opto 4N25, indutivo/Hall, NTC, MLX90614, LSM6DS3 e NEO-6M",
          "Dimensionamento da taxa de amostragem pelo teorema de Nyquist",
          "Filtragem em tempo real: média móvel exponencial (EMA) e filtro de Kalman"
        ]
      },
      pratica: {
        descricao: "Produzir a documentação técnica do pacote de sensores atual, detalhando interface elétrica, equação de conversão, rotina de calibração e aplicação no veículo."
      },
      testeFinal: {
        descricao: "Especificar o novo pacote de sensoriamento para o Nacional 2027 (pressão de freio, nível de combustível e posição de pedais), justificando taxas de amostragem (Nyquist) e filtros."
      },
      referenciasCodigo: [
        "Mangue-Baja-Regional-2026/ECUs/aquisicao/VMU_Center/Core/Src/kalman.c",
        "Mangue-Baja-Regional-2026/scripts/calibracao.py",
        "Mangue-Baja-Nacional-2027/testes/gps_velocidade/nyquist.md"
      ],
      playlists: []
    },
    {
      id: "mod-07",
      numero: "07",
      faseId: "fase-3",
      titulo: "Microcontroladores STM32 (FCU, RCU e RAU)",
      teoria: {
        descricao: "Arquitetura ARM Cortex-M3 (STM32F103C8 @ 72 MHz), configuração de periféricos (GPIO, EXTI, Timers, ADC, I²C 100 kHz com recuperação de barramento) em HAL/CubeIDE e CMSIS.",
        topicos: [
          "Relógio, interrupções externas (EXTI), timers e aquisição via ADC",
          "Comunicação I²C robusta com rotina de recuperação de barramento",
          "Comparativo entre abstração HAL (CubeIDE) e bare-metal/CMSIS (RAU)"
        ]
      },
      pratica: {
        descricao: "Desenvolver, gravar e validar em bancada um firmware STM32 realizando aquisição de um sensor real (ADC ou EXTI) com filtragem e sinalização de status."
      },
      testeFinal: {
        descricao: "Integrar um novo canal de sensoriamento do Nacional 2027 na placa de aquisição (FCU ou RAU), publicando o dado calibrado e filtrado na rede CAN."
      },
      referenciasCodigo: [
        "Mangue-Baja-Regional-2026/ECUs/aquisicao/VMU_Rear/Core/Src/",
        "Mangue-Baja-Nacional-2027/firmware/aquisição/RAU/src/main.c"
      ],
      playlists: []
    },
    {
      id: "mod-08",
      numero: "08",
      faseId: "fase-3",
      titulo: "Rede CAN Automotiva (500 kbit/s) e DBC",
      teoria: {
        descricao: "Camada física CAN (TJA1050, 120 Ω), arbitragem por ID 11-bit, tratamento de erros (TEC/REC, AutoBusOff, AutoRetransmission), modo Listen-Only e especificação DBC.",
        topicos: [
          "Arbitragem, estrutura de frames de 8 bytes e recuperação de Bus-Off",
          "Mapa de IDs do protótipo (aquisição 0x100–0x2FF e comandos 0x700+)",
          "Criação e inspeção de arquivos .dbc no SavvyCAN em modo Listen-Only"
        ]
      },
      pratica: {
        descricao: "Inspecionar o barramento CAN em bancada com a estação cabeada e o arquivo mangue_baja.dbc, decodificando frames das ECUs e validando o comando de diagnóstico 0x702."
      },
      testeFinal: {
        descricao: "Atualizar a especificação DBC com os novos sinais do Nacional 2027 e validar a comunicação bidirecional estável entre FCU, RCU, RTU e Volante sem erros de barramento."
      },
      referenciasCodigo: [
        "Mangue-Baja-Regional-2026/documentos/mangue_baja.dbc",
        "Mangue-Baja-Nacional-2027/relatorio_e_apresentacoes/materiais_extras/ids_can.md"
      ],
      playlists: []
    },
    {
      id: "mod-09",
      numero: "09",
      faseId: "fase-4",
      titulo: "ESP32 (ESP-IDF), FreeRTOS, RTU e Volante",
      teoria: {
        descricao: "Sistemas de tempo real com FreeRTOS no ESP-IDF (tasks, queues, mutexes), driver TWAI (CAN), datalogger SD (SPI + FatFs), display OLED SSD1309 e servidor HTTP SoftAP.",
        topicos: [
          "Arquitetura concorrente em FreeRTOS e gestão de prioridades",
          "RTU: agregação CAN, gravação contínua LOG####.BIN e SoftAP (192.168.4.1)",
          "Volante: páginas de telemetria no OLED e protocolo de alertas BOX (0x703/0x704)"
        ]
      },
      pratica: {
        descricao: "Compilar e gravar o firmware da RTU ou do Volante em bancada, validando o acesso ao SoftAP de diagnóstico (/api/diag) ou a navegação e alertas do display OLED."
      },
      testeFinal: {
        descricao: "Implementar e validar uma nova funcionalidade na RTU ou no Volante (ex.: métrica adicional de diagnóstico no SoftAP ou indicador dedicado no painel OLED)."
      },
      referenciasCodigo: [
        "Rear-Transmission-Unit/main/app_main.c",
        "Mangue-Baja-Regional-2026/ECUs/Steering Wheel/main/main.c"
      ],
      playlists: []
    },
    {
      id: "mod-10",
      numero: "10",
      faseId: "fase-4",
      titulo: "Telemetria (LoRa / MQTT) e Engenharia de Dados",
      teoria: {
        descricao: "Enlace sem fio LoRa Ebyte E32 (half-duplex, pacote 56 B + CRC-8, BER/PER), arquitetura 4G/MQTT (A7670SA), estação de box (FastAPI + React) e análise pós-ensaio em Python.",
        topicos: [
          "Protocolo de telemetria 56 B, controle de retries e métricas de enlace",
          "Integração estação pit (USB/LoRa), servidor FastAPI e dashboard WebSocket",
          "Decodificação de LOG####.BIN para CSV e análise de desempenho em pista"
        ]
      },
      pratica: {
        descricao: "Montar o enlace completo em bancada (ECUs, RTU/estação pit e dashboard), executar o roteiro de validação de oficina e exportar uma sessão completa de dados e eventos."
      },
      testeFinal: {
        descricao: "Conduzir um ensaio completo (calibração, aquisição em SD, telemetria e pós-processamento em Python), entregando um relatório técnico com recomendações para outro subsistema."
      },
      referenciasCodigo: [
        "Rear-Transmission-Unit/components/ebyte_e32/ebyte_e32.c",
        "Mangue-Baja-Regional-2026/telemetria/interface_e_servidor/"
      ],
      playlists: []
    }
  ]
};
