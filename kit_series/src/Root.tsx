import {Composition, Still} from "remotion";
import {H, W} from "./base";
import {FichaPersonagens} from "./cenas";
import {FPS, TOTAL_FRAMES} from "./roteiro";
import {PranchaA, PranchaB, QUADROS, Prancha} from "./Storyboard";
import {QUADROS_EP18} from "./cenasEp18";
import {QUADROS_NIKE} from "./cenasNike";
import {QUADROS_TAM} from "./cenasTam";
import {OriginalTam, FPS_TAM, TOTAL_TAM} from "./VideoTam";
import {CapaOriginalTam, CapaOriginalTamGrade} from "./CapasTam";
import {EstB1, EstB7, EstB13, EstC1, EstC7, EstC13, EstD1, EstD7, EstD13, PranchaEstilos} from "./estilos";
import {AnonimaEp} from "./VideoEp";
import {AnonimaEp18, FPS_EP18, TOTAL_EP18} from "./VideoEp18";
import {AnonimaEp18TT, FPS_EP18_TT, TOTAL_EP18_TT} from "./VideoEp18TT";
import {OriginalNike, FPS_NIKE, TOTAL_NIKE} from "./VideoNike";
import {CapaAnonimaEp18, CapaAnonimaEp18Grade, CapaOriginalNike, CapaOriginalNikeGrade} from "./Capas";
import {OriginalPilates, FPS_PILATES, TOTAL_PILATES} from "./VideoPilates";
import {QUADROS_PILATES} from "./cenasPilates";
import {CapaOriginalPilates, CapaOriginalPilatesGrade} from "./CapasNovas";
import {AnonimaGatorade, AnonimaGatoradeTT, FPS_GATORADE, TOTAL_GATORADE} from "./VideoGatorade";
import {QUADROS_GATORADE} from "./cenasGatorade";
import {CapaAnonimaGatorade, CapaAnonimaGatoradeGrade} from "./CapasGatorade";
import {AnonimaToyota, AnonimaToyotaTT, FPS_TOYOTA, TOTAL_TOYOTA} from "./VideoToyota";
import {QUADROS_TOYOTA} from "./cenasToyota";
import {CapaAnonimaToyota, CapaAnonimaToyotaGrade} from "./CapasNovas";
import {Parte2Toyota, FPS_TOYOTA_P2, TOTAL_TOYOTA_P2} from "./VideoToyotaP2";
import {Parte2Gatorade, FPS_GATORADE_P2, TOTAL_GATORADE_P2} from "./VideoGatoradeP2";
import {QUADROS_GATORADE_P2} from "./cenasGatoradeP2";
import {AnonimaHabibs, AnonimaHabibsTT, FPS_HABIBS, TOTAL_HABIBS} from "./VideoHabibs";
import {QUADROS_HABIBS} from "./cenasHabibs";
import {CapaAnonimaHabibs, CapaAnonimaHabibsGrade} from "./CapasHabibs";
import {Parte2Habibs, FPS_HABIBS_P2, TOTAL_HABIBS_P2} from "./VideoHabibsP2";
import {QUADROS_HABIBS_P2} from "./cenasHabibsP2";
import {AnonimaApple, AnonimaAppleTT, FPS_APPLE, TOTAL_APPLE} from "./VideoApple";
import {QUADROS_APPLE} from "./cenasApple";
import {CapaAnonimaApple, CapaAnonimaAppleGrade} from "./CapasApple";
import {AnonimaItunes30, AnonimaLocaliza30, AnonimaBarbie30, AnonimaVictoriasSecret30, FPS_30, TOTAL_30} from "./Videos30";
import {CapaParte2Toyota, CapaParte2Gatorade, CapaParte2Haagen, CapaParte2Habibs, CapaParte2Apple, CapaParte2Localiza, CapaParte2Itunes, CapaParte2Barbie, CapaParte2VictoriasSecret} from "./CapasParte2";
import {AnonimaBarbie, AnonimaBarbieTT, FPS_BARBIE, TOTAL_BARBIE} from "./VideoBarbie";
import {QUADROS_BARBIE} from "./cenasBarbie";
import {AnonimaBarbieV2, AnonimaBarbieV2TT, FPS_BARBIE_V2, TOTAL_BARBIE_V2} from "./VideoBarbieV2";
import {QUADROS_BARBIE_V2} from "./cenasBarbieV2";
import {Parte2BarbieV2} from "./VideoBarbieP2V2";
import {CapaParte2BarbieV2, CapaParte2VictoriasSecretV2} from "./CapasParte2V2";
import {Parte2VictoriasSecretV2} from "./VideoVictoriasP2V2";
import {QUADROS_VS_P2V2} from "./cenasVictoriasP2V2";
import {QUADROS_BARBIE_P2V2} from "./cenasBarbieP2V2";
import {AnonimaVictoriasSecretV2, AnonimaVictoriasSecretV2TT, FPS_VS_V2, TOTAL_VS_V2} from "./VideoVictoriasV2";
import {QUADROS_VS_V2} from "./cenasVictoriasV2";
import {CapaAnonimaBarbie, CapaAnonimaBarbieGrade} from "./CapasBarbie";
import {AnonimaCocaCola, AnonimaCocaColaTT, FPS_COCACOLA, TOTAL_COCACOLA} from "./VideoCocaCola";
import {QUADROS_COCACOLA_V2} from "./cenasCocaColaV2";
import {CapaAnonimaCocaCola, CapaAnonimaCocaColaGrade} from "./CapasCocaCola";
import {Parte2CocaCola} from "./VideoCocaColaP2";
import {QUADROS_COCACOLA_P2} from "./cenasCocaColaP2";
import {CapaParte2CocaCola} from "./CapasParte2CocaCola";
import {AnonimaCocaColaV3, AnonimaCocaColaV3TT, TOTAL_COCACOLA_V3, FPS_COCACOLA_V3} from "./VideoCocaColaV3";
import {QUADROS_COCACOLA_V3_IG} from "./cenasCocaColaV3";
import {CapaAnonimaCocaColaV3, CapaAnonimaCocaColaV3Grade} from "./CapasCocaColaV3";
import {Parte2CocaColaV3} from "./VideoCocaColaP2V3";
import {EscadaBoticario, TOTAL_ESCADA, FPS_ESCADA} from "./VideoEscadaBoticario";
import {BASE_ESCADA_BOTICARIO} from "./cenasEscadaBoticario";
import {CapaEscadaBoticario, CapaEscadaBoticarioGrade} from "./CapasEscadaBoticario";
import {EscadaBoticarioV2, TOTAL_ESCADA2, FPS_ESCADA2} from "./VideoEscadaBoticarioV2";
import {EscadaVespa, TOTAL_ESCADA_VESPA, FPS_ESCADA_VESPA} from "./VideoEscadaVespa";
import {CapaEscadaVespa, CapaEscadaVespaGrade} from "./CapasEscadaVespa";
import {EscadaFord, TOTAL_ESCADA_FORD, FPS_ESCADA_FORD} from "./VideoFordEscada";
import {CapaFordEscada, CapaFordEscadaGrade} from "./CapasFordEscada";
import {EscadaHarley, TOTAL_ESCADA_HARLEY, FPS_ESCADA_HARLEY} from "./VideoHarleyEscada";
import {CapaHarleyEscada, CapaHarleyEscadaGrade} from "./CapasHarleyEscada";
import {EscadaMcdonalds, TOTAL_ESCADA_MCDONALDS, FPS_ESCADA_MCDONALDS} from "./VideoMcdonaldsEscada";
import {CapaMcdonaldsEscada, CapaMcdonaldsEscadaGrade} from "./CapasMcdonaldsEscada";
import {EscadaXerox, TOTAL_ESCADA_XEROX, FPS_ESCADA_XEROX} from "./VideoXeroxEscada";
import {CapaXeroxEscada, CapaXeroxEscadaGrade} from "./CapasXeroxEscada";
import {EscadaCasasBahia, TOTAL_ESCADA_CASASBAHIA, FPS_ESCADA_CASASBAHIA} from "./VideoCasasBahiaEscada";
import {CapaCasasBahiaEscada, CapaCasasBahiaEscadaGrade} from "./CapasCasasBahiaEscada";
import {EscadaLacoste, TOTAL_ESCADA_LACOSTE, FPS_ESCADA_LACOSTE} from "./VideoLacosteEscada";
import {CapaLacosteEscada, CapaLacosteEscadaGrade} from "./CapasLacosteEscada";
import {EscadaMagazineLuiza, TOTAL_ESCADA_MAGAZINELUIZA, FPS_ESCADA_MAGAZINELUIZA} from "./VideoMagazineLuizaEscada";
import {CapaMagazineLuizaEscada, CapaMagazineLuizaEscadaGrade} from "./CapasMagazineLuizaEscada";
import {EscadaJacuzzi, TOTAL_JACUZZI_ESCADA, FPS_JACUZZI_ESCADA} from "./VideoJacuzziEscada";
import {CapaJacuzziEscada, CapaJacuzziEscadaGrade} from "./CapasJacuzziEscada";
import {EscadaHonda, TOTAL_HONDA_ESCADA, FPS_HONDA_ESCADA} from "./VideoHondaEscada";
import {CapaHondaEscada, CapaHondaEscadaGrade} from "./CapasHondaEscada";
import {EscadaLamborghini, TOTAL_LAMBO_ESCADA, FPS_LAMBO_ESCADA} from "./VideoLamborghiniEscada";
import {CapaLamborghiniEscada, CapaLamborghiniEscadaGrade} from "./CapasLamborghiniEscada";
import {EscadaIntel, TOTAL_INTEL_ESCADA, FPS_INTEL_ESCADA} from "./VideoIntelEscada";
import {CapaIntelEscada, CapaIntelEscadaGrade} from "./CapasIntelEscada";
import {EscadaSwatch, TOTAL_SWATCH_ESCADA, FPS_SWATCH_ESCADA} from "./VideoSwatchEscada";
import {CapaSwatchEscada, CapaSwatchEscadaGrade} from "./CapasSwatchEscada";
import {EscadaNatura, TOTAL_NATURA_ESCADA, FPS_NATURA_ESCADA} from "./VideoNaturaEscada";
import {CapaNaturaEscada, CapaNaturaEscadaGrade} from "./CapasNaturaEscada";
import {EscadaAirbus, TOTAL_AIRBUS_ESCADA, FPS_AIRBUS_ESCADA} from "./VideoAirbusEscada";
import {CapaAirbusEscada, CapaAirbusEscadaGrade} from "./CapasEscadaAirbus";
import {AnonimaPostit, TOTAL_POSTIT, FPS_POSTIT} from "./VideoPostitV3";
import {BASE_POSTIT_V3} from "./cenasPostitV3";
import {CapaAnonimaPostit, CapaAnonimaPostitGrade} from "./CapasPostitV3";
import {AnonimaBicV3, AnonimaBicV3TT, AnonimaBicIG, TOTAL_BIC_IG, FPS_BIC_IG, TOTAL_BIC_V3, FPS_BIC_V3} from "./VideoBicV3";
import {BASE_BIC_V3, BASE_BIC_IG} from "./cenasBicV3";
import {CapaAnonimaBicV3, CapaAnonimaBicV3Grade} from "./CapasBicV3";
import {Parte2Bic} from "./VideoBicP2";
import {QUADROS_BIC_P2} from "./cenasBicP2";
import {CapaParte2Bic} from "./CapasParte2Bic";
import {QUADROS_COCACOLA_P2V3} from "./cenasCocaColaP2V3";
import {CapaParte2CocaColaV3} from "./CapasParte2CocaColaV3";
import {AnonimaStarbucksOrigemV3, AnonimaStarbucksOrigemV3TT, TOTAL_STARBUCKSORIGEM_V3, FPS_STARBUCKSORIGEM_V3} from "./VideoStarbucksOrigemV3";
import {BASE_STARBUCKSORIGEM_V3} from "./cenasStarbucksOrigemV3";
import {CapaAnonimaStarbucksOrigemV3, CapaAnonimaStarbucksOrigemV3Grade} from "./CapasStarbucksOrigemV3";
import {Parte2StarbucksOrigem} from "./VideoStarbucksOrigemP2";
import {QUADROS_STARBUCKSORIGEM_P2} from "./cenasStarbucksOrigemP2";
import {CapaParte2StarbucksOrigem} from "./CapasParte2StarbucksOrigem";
import {AnonimaToyotaLexusV2, AnonimaToyotaLexusV2TT, FPS_TOYOTALEXUS_V2, TOTAL_TOYOTALEXUS_V2} from "./VideoToyotaLexusV2";
import {QUADROS_TOYOTALEXUS_V2} from "./cenasToyotaLexusV2";
import {CapaAnonimaToyotaLexusV2, CapaParte2ToyotaLexusV2} from "./CapasToyotaLexus";
import {Parte2ToyotaLexusV2} from "./VideoToyotaLexusP2V2";
import {QUADROS_TOYOTALEXUS_P2V2} from "./cenasToyotaLexusP2V2";
import {AnonimaStarbucksV2, AnonimaStarbucksV2TT, FPS_STARBUCKS, TOTAL_STARBUCKS} from "./VideoStarbucksV2";
import {QUADROS_STARBUCKS_V2} from "./cenasStarbucksV2";
import {AnonimaPlayboyV2, AnonimaPlayboyV2TT, FPS_PLAYBOY_V2, TOTAL_PLAYBOY_V2} from "./VideoPlayboyV2";
import {QUADROS_PLAYBOY_V2} from "./cenasPlayboyV2";
import {CapaAnonimaPlayboy, CapaParte2Playboy} from "./CapasPlayboy";
import {AnonimaPlayboyV3, TOTAL_PLAYBOY_V3, FPS_PLAYBOY_V3} from "./VideoPlayboyV3";
import {BASE_PLAYBOY_V3} from "./cenasPlayboyV3";
import {AnonimaToyotaLexusV3, TOTAL_TOYOTALEXUS_V3, FPS_TOYOTALEXUS_V3} from "./VideoToyotaLexusV3";
import {BASE_TOYOTALEXUS_V3} from "./cenasToyotaLexusV3";
import {CapaAnonimaToyotaLexusV3} from "./CapasToyotaLexusV3";
import {Parte2PlayboyV2} from "./VideoPlayboyP2V2";
import {QUADROS_PLAYBOY_P2V2} from "./cenasPlayboyP2V2";
import {CapaAnonimaStarbucks, CapaAnonimaStarbucksGrade} from "./CapasStarbucksV2";
import {AnonimaStarbucksV3, TOTAL_STARBUCKS_V3, FPS_STARBUCKS_V3} from "./VideoStarbucksV3";
import {BASE_STARBUCKS_V3} from "./cenasStarbucksV3";
import {CapaAnonimaStarbucksV3, CapaAnonimaStarbucksV3Grade} from "./CapasStarbucksV3";
import {Parte2Starbucks, FPS_STARBUCKS_P2, TOTAL_STARBUCKS_P2} from "./VideoStarbucksP2";
import {AnonimaLevi, AnonimaLeviTT, TOTAL_LEVI, FPS_LEVI} from "./VideoLevi";
import {BASE_LEVI} from "./cenasLevi";
import {CapaAnonimaLevi, CapaAnonimaLeviGrade, CapaParte2Levi} from "./CapasLevi";
import {Parte2Levi, FPS_LEVI_P2, TOTAL_LEVI_P2} from "./VideoLeviP2";
import {BASE_LEVI_P2} from "./cenasLeviP2";
import {QUADROS_STARBUCKS_P2} from "./cenasStarbucksP2";
import {CapaParte2Starbucks} from "./CapasParte2Starbucks";
import {Parte2Barbie, FPS_BARBIE_P2, TOTAL_BARBIE_P2} from "./VideoBarbieP2";
import {QUADROS_BARBIE_P2} from "./cenasBarbieP2";
import {AnonimaVictoriasSecret, AnonimaVictoriasSecretTT, FPS_VICTORIASSECRET, TOTAL_VICTORIASSECRET} from "./VideoVictoriasSecret";
import {QUADROS_VICTORIASSECRET} from "./cenasVictoriasSecret";
import {CapaAnonimaVictoriasSecret, CapaAnonimaVictoriasSecretGrade} from "./CapasVictoriasSecret";
import {VictoriasSecretP2, FPS_VICTORIASSECRET_P2, TOTAL_VICTORIASSECRET_P2} from "./VideoVictoriasSecretP2";
import {QUADROS_VICTORIASSECRET_P2} from "./cenasVictoriasSecretP2";
import {AnonimaLocaliza, AnonimaLocalizaTT, FPS_LOCALIZA, TOTAL_LOCALIZA} from "./VideoLocaliza";
import {QUADROS_LOCALIZA} from "./cenasLocaliza";
import {CapaAnonimaLocaliza, CapaAnonimaLocalizaGrade} from "./CapasLocaliza";
import {Parte2Localiza, FPS_LOCALIZA_P2, TOTAL_LOCALIZA_P2} from "./VideoLocalizaP2";
import {QUADROS_LOCALIZA_P2} from "./cenasLocalizaP2";
import {AnonimaItunes, AnonimaItunesTT, FPS_ITUNES, TOTAL_ITUNES} from "./VideoItunes";
import {QUADROS_ITUNES} from "./cenasItunes";
import {CapaAnonimaItunes, CapaAnonimaItunesGrade} from "./CapasItunes";
import {Parte2Itunes, FPS_ITUNES_P2, TOTAL_ITUNES_P2} from "./VideoItunesP2";
import {QUADROS_ITUNES_P2} from "./cenasItunesP2";
import {Parte2Apple, FPS_APPLE_P2, TOTAL_APPLE_P2} from "./VideoAppleP2";
import {QUADROS_APPLE_P2} from "./cenasAppleP2";
import {Parte2Haagen, FPS_HAAGEN_P2, TOTAL_HAAGEN_P2} from "./VideoHaagenP2";
import {QUADROS_HAAGEN_P2} from "./cenasHaagenP2";
import {QUADROS_TOYOTA_P2} from "./cenasToyotaP2";
import {FotoPerfil, FotoPerfilMarinho, LogoOpcoes, LogoZona} from "./Logo";
import {AnonimaOBoticario, AnonimaOBoticarioTT, TOTAL_OBOTICARIO, FPS_OBOTICARIO} from "./VideoOBoticario";
import {BASE_OBOTICARIO} from "./cenasOBoticario";
import {CapaAnonimaOBoticario, CapaAnonimaOBoticarioGrade} from "./CapasOBoticario";
import {Parte2OBoticario} from "./VideoOBoticarioP2";
import {QUADROS_OBOTICARIO_P2} from "./cenasOBoticarioP2";
import {CapaParte2OBoticario} from "./CapasOBoticarioP2";
import {AnonimaGillette, AnonimaGilletteTT, TOTAL_GILLETTE, FPS_GILLETTE} from "./VideoGillette";
import {BASE_GILLETTE} from "./cenasGillette";
import {CapaAnonimaGillette, CapaAnonimaGilletteGrade} from "./CapasGillette";
import {Parte2Gillette} from "./VideoGilletteP2";
import {QUADROS_GILLETTE_P2} from "./cenasGilletteP2";
import {CapaParte2Gillette} from "./CapasGilletteP2";
import {PistaSlide1, PistaSlide2, PistaSlide3, PistaSlide4, PistaSlide5, PranchaPistasNintendo, SH, SW} from "./PistasNintendo";
import {PistaSlide1 as HavSlide1, PistaSlide2 as HavSlide2, PistaSlide3 as HavSlide3, PistaSlide4 as HavSlide4, PistaSlide5 as HavSlide5} from "./PistasHavaianas";
import {PistaSlide1 as JeepSlide1, PistaSlide2 as JeepSlide2, PistaSlide3 as JeepSlide3, PistaSlide4 as JeepSlide4, PistaSlide5 as JeepSlide5} from "./PistasJeep";
import {AnonimaMcdonaldsV2, AnonimaMcdonaldsV2TT, FPS_MCDONALDS_V2, TOTAL_MCDONALDS_V2} from "./VideoMcdonaldsV2";
import {BASE_MCDONALDS_V2} from "./cenasMcdonaldsV2";
import {CapaAnonimaMcdonaldsV2, CapaAnonimaMcdonaldsV2Grade, CapaParte2McdonaldsV2} from "./CapasMcdonaldsV2";
import {Parte2McdonaldsV2} from "./VideoMcdonaldsP2V2";
import {QUADROS_MCDONALDS_P2V2} from "./cenasMcdonaldsP2V2";
import {AnonimaKleenexV2, AnonimaKleenexV2TT, FPS_KLEENEX_V2, TOTAL_KLEENEX_V2} from "./VideoKleenexV2";
import {BASE_KLEENEX_V2} from "./cenasKleenexV2";
import {CapaAnonimaKleenexV2, CapaAnonimaKleenexV2Grade, CapaParte2KleenexV2} from "./CapasKleenexV2";
import {Parte2KleenexV2} from "./VideoKleenexP2V2";
import {QUADROS_KLEENEX_P2V2} from "./cenasKleenexP2V2";
import {AnonimaLiquidPaperV2, AnonimaLiquidPaperV2TT, FPS_LIQUIDPAPER_V2, TOTAL_LIQUIDPAPER_V2} from "./VideoLiquidPaperV2";
import {BASE_LIQUIDPAPER_V2} from "./cenasLiquidPaperV2";
import {CapaAnonimaLiquidPaperV2, CapaAnonimaLiquidPaperV2Grade, CapaParte2LiquidPaperV2} from "./CapasLiquidPaperV2";
import {Parte2LiquidPaperV2} from "./VideoLiquidPaperP2V2";
import {QUADROS_LIQUIDPAPER_P2V2} from "./cenasLiquidPaperP2V2";
import {AnonimaGates, AnonimaGatesTT, TOTAL_GATES, FPS_GATES} from "./VideoGates";
import {BASE_GATES} from "./cenasGates";
import {CapaAnonimaGates, CapaAnonimaGatesGrade} from "./CapasGates";
import {Parte2Gates} from "./VideoGatesP2";
import {QUADROS_GATES_P2} from "./cenasGatesP2";
import {CapaParte2Gates} from "./CapasGatesP2";
import {AnonimaIpod, AnonimaIpodTT, TOTAL_IPOD, FPS_IPOD} from "./VideoIpod";
import {BASE_IPOD} from "./cenasIpod";
import {CapaAnonimaIpod, CapaAnonimaIpodGrade} from "./CapasIpod";
import {Parte2Ipod} from "./VideoIpodP2";
import {QUADROS_IPOD_P2} from "./cenasIpodP2";
import {CapaParte2Ipod} from "./CapasIpodP2";
import {AnonimaDisneyV2, AnonimaDisneyV2TT, FPS_DISNEY_V2, TOTAL_DISNEY_V2} from "./VideoDisney";
import {BASE_DISNEY_V2} from "./cenasDisney";
import {CapaAnonimaDisneyV2, CapaAnonimaDisneyV2Grade, CapaParte2DisneyV2} from "./CapasDisney";
import {Parte2DisneyV2} from "./VideoDisneyP2";
import {QUADROS_DISNEY_P2V2} from "./cenasDisneyP2";
import {AnonimaSadiaV2, AnonimaSadiaV2TT, TOTAL_SADIA_V2, FPS_SADIA_V2} from "./VideoSadiaV2";
import {BASE_SADIA_V2} from "./cenasSadiaV2";
import {CapaAnonimaSadiaV2, CapaAnonimaSadiaV2Grade} from "./CapasSadiaV2";
import {Parte2SadiaV2} from "./VideoSadiaP2V2";
import {QUADROS_SADIA_P2V2} from "./cenasSadiaP2V2";
import {CapaParte2SadiaV2} from "./CapasParte2SadiaV2";
import {AnonimaAppleDellV2, AnonimaAppleDellV2TT, TOTAL_APPLEDELL_V2, FPS_APPLEDELL_V2} from "./VideoAppleDellV2";
import {BASE_APPLEDELL_V2} from "./cenasAppleDellV2";
import {CapaAnonimaAppleDellV2, CapaAnonimaAppleDellV2Grade} from "./CapasAppleDellV2";
import {Parte2AppleDellV2} from "./VideoAppleDellP2";
import {QUADROS_APPLEDELL_P2V2} from "./cenasAppleDellP2V2";
import {CapaParte2AppleDellV2} from "./CapasAppleDellP2V2";
import {AnonimaYoutube, AnonimaYoutubeTT, TOTAL_YOUTUBE, FPS_YOUTUBE} from "./VideoYoutube";
import {BASE_YOUTUBE} from "./cenasYoutube";
import {CapaAnonimaYoutube, CapaAnonimaYoutubeGrade} from "./CapasYoutube";
import {Parte2Youtube} from "./VideoYoutubeP2";
import {QUADROS_YOUTUBE_P2} from "./cenasYoutubeP2";
import {CapaParte2Youtube} from "./CapasYoutubeP2";
import {AnonimaMelittaV2, AnonimaMelittaV2TT, TOTAL_MELITTA, FPS_MELITTA} from "./VideoMelittaV2";
import {BASE_MELITTA_V2} from "./cenasMelittaV2";
import {CapaAnonimaMelitta, CapaAnonimaMelittaGrade} from "./CapasMelitta";
import {Parte2Melitta} from "./VideoMelittaP2";
import {QUADROS_MELITTA_P2} from "./cenasMelittaP2";
import {CapaParte2Melitta} from "./CapasMelittaP2";
import {AnonimaSonyV2, AnonimaSonyV2TT, TOTAL_SONY, FPS_SONY} from "./VideoSonyV2";
import {BASE_SONY_V2} from "./cenasSonyV2";
import {CapaAnonimaSony, CapaAnonimaSonyGrade} from "./CapasSony";
import {Parte2Sony} from "./VideoSonyP2";
import {QUADROS_SONY_P2} from "./cenasSonyP2";
import {CapaParte2Sony} from "./CapasSonyP2";
import {AnonimaPradaV2, AnonimaPradaV2TT, TOTAL_PRADA, FPS_PRADA} from "./VideoPradaV2";
import {BASE_PRADA_V2} from "./cenasPradaV2";
import {CapaAnonimaPrada, CapaAnonimaPradaGrade} from "./CapasPrada";
import {Parte2Prada} from "./VideoPradaP2";
import {QUADROS_PRADA_P2V2} from "./cenasPradaP2V2";
import {CapaParte2Prada} from "./CapasPradaP2";
import {AnonimaMonopolyV2, AnonimaMonopolyV2TT, TOTAL_MONOPOLY, FPS_MONOPOLY} from "./VideoMonopolyV2";
import {BASE_MONOPOLY_V2} from "./cenasMonopolyV2";
import {CapaAnonimaMonopoly, CapaAnonimaMonopolyGrade} from "./CapasMonopoly";
import {Parte2Monopoly} from "./VideoMonopolyP2";
import {QUADROS_MONOPOLY_P2} from "./cenasMonopolyP2";
import {CapaParte2Monopoly} from "./CapasMonopolyP2";
import {AnonimaAvonV2, AnonimaAvonV2TT, TOTAL_AVON, FPS_AVON} from "./VideoAvonV2";
import {BASE_AVON_V2} from "./cenasAvonV2";
import {CapaAnonimaAvon, CapaAnonimaAvonGrade} from "./CapasAvon";
import {Parte2Avon} from "./VideoAvonP2V2";
import {QUADROS_AVON_P2} from "./cenasAvonP2V2";
import {CapaParte2Avon} from "./CapasAvonP2";
import {AnonimaMaspV2, AnonimaMaspV2TT, TOTAL_MASP, FPS_MASP} from "./VideoMaspV2";
import {BASE_MASP_V2} from "./cenasMaspV2";
import {AnonimaMichelangeloV2, AnonimaMichelangeloV2TT, TOTAL_MICHELANGELO, FPS_MICHELANGELO} from "./VideoMichelangeloV2";
import {BASE_MICHELANGELO_V2} from "./cenasMichelangeloV2";
import {CapaAnonimaMichelangelo, CapaAnonimaMichelangeloGrade} from "./CapasMichelangelo";
import {Parte2Michelangelo} from "./VideoMichelangeloP2";
import {QUADROS_MICHELANGELO_P2V2} from "./cenasMichelangeloP2V2";
import {CapaParte2Michelangelo} from "./CapasMichelangeloP2";
import {CapaAnonimaMasp, CapaAnonimaMaspGrade} from "./CapasMasp";
import {Parte2Masp} from "./VideoMaspP2";
import {QUADROS_MASP_P2V2} from "./cenasMaspP2V2";
import {CapaParte2Masp} from "./CapasMaspP2";
import {AnonimaRodizio, AnonimaRodizioTT, TOTAL_RODIZIO, FPS_RODIZIO} from "./VideoRodizio";
import {BASE_RODIZIO} from "./cenasRodizio";
import {CapaAnonimaRodizio, CapaAnonimaRodizioGrade} from "./CapasRodizio";
import {Parte2Rodizio} from "./VideoRodizioP2";
import {QUADROS_RODIZIO_P2} from "./cenasRodizioP2";
import {CapaParte2Rodizio} from "./CapasRodizioP2";

export const RemotionRoot: React.FC = () => {
	const dim = {width: W, height: H};
	return (
		<>
			<Composition id="AnonimaEp" component={AnonimaEp} durationInFrames={TOTAL_FRAMES} fps={FPS} {...dim} />
			<Composition id="AnonimaEp18" component={AnonimaEp18} durationInFrames={TOTAL_EP18} fps={FPS_EP18} {...dim} />
			<Composition id="AnonimaEp18TT" component={AnonimaEp18TT} durationInFrames={TOTAL_EP18_TT} fps={FPS_EP18_TT} {...dim} />
			<Composition id="OriginalTam" component={OriginalTam} durationInFrames={TOTAL_TAM} fps={FPS_TAM} {...dim} />
			<Still id="CapaOriginalTam" component={CapaOriginalTam} {...dim} />
			<Still id="CapaOriginalTamGrade" component={CapaOriginalTamGrade} width={W} height={1350} />
			{QUADROS_TAM.map((q) => (
				<Still key={q.n} id={`TamQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="OriginalNike" component={OriginalNike} durationInFrames={TOTAL_NIKE} fps={FPS_NIKE} {...dim} />
			<Composition id="AnonimaToyota" component={AnonimaToyota} durationInFrames={TOTAL_TOYOTA} fps={FPS_TOYOTA} {...dim} />
			<Composition id="AnonimaToyotaTT" component={AnonimaToyotaTT} durationInFrames={TOTAL_TOYOTA} fps={FPS_TOYOTA} {...dim} />
			<Still id="CapaAnonimaToyota" component={CapaAnonimaToyota} {...dim} />
			<Still id="CapaAnonimaToyotaGrade" component={CapaAnonimaToyotaGrade} width={W} height={1350} />
			{QUADROS_TOYOTA.map((q) => (
				<Still key={q.n} id={`ToyotaQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="Parte2Toyota" component={Parte2Toyota} durationInFrames={TOTAL_TOYOTA_P2} fps={FPS_TOYOTA_P2} {...dim} />
			{QUADROS_TOYOTA_P2.map((q) => (
				<Still key={q.n} id={`Toyota2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaGatorade" component={AnonimaGatorade} durationInFrames={TOTAL_GATORADE} fps={FPS_GATORADE} {...dim} />
			<Composition id="AnonimaGatoradeTT" component={AnonimaGatoradeTT} durationInFrames={TOTAL_GATORADE} fps={FPS_GATORADE} {...dim} />
			<Still id="CapaAnonimaGatorade" component={CapaAnonimaGatorade} {...dim} />
			<Still id="CapaAnonimaGatoradeGrade" component={CapaAnonimaGatoradeGrade} width={W} height={1350} />
			{QUADROS_GATORADE.map((q) => (
				<Still key={q.n} id={`GatoradeQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaItunes30" component={AnonimaItunes30} durationInFrames={TOTAL_30} fps={FPS_30} {...dim} />
			<Composition id="AnonimaLocaliza30" component={AnonimaLocaliza30} durationInFrames={TOTAL_30} fps={FPS_30} {...dim} />
			<Composition id="AnonimaHabibs" component={AnonimaHabibs} durationInFrames={TOTAL_HABIBS} fps={FPS_HABIBS} {...dim} />
			<Composition id="AnonimaHabibsTT" component={AnonimaHabibsTT} durationInFrames={TOTAL_HABIBS} fps={FPS_HABIBS} {...dim} />
			<Still id="CapaAnonimaHabibs" component={CapaAnonimaHabibs} {...dim} />
			<Still id="CapaAnonimaHabibsGrade" component={CapaAnonimaHabibsGrade} width={W} height={1350} />
			{QUADROS_HABIBS.map((q) => (
				<Still key={q.n} id={`HabibsQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaApple" component={AnonimaApple} durationInFrames={TOTAL_APPLE} fps={FPS_APPLE} {...dim} />
			<Composition id="AnonimaAppleTT" component={AnonimaAppleTT} durationInFrames={TOTAL_APPLE} fps={FPS_APPLE} {...dim} />
			<Still id="CapaAnonimaApple" component={CapaAnonimaApple} {...dim} />
			<Still id="CapaParte2Toyota" component={CapaParte2Toyota} {...dim} />
			<Still id="CapaParte2Gatorade" component={CapaParte2Gatorade} {...dim} />
			<Still id="CapaParte2Haagen" component={CapaParte2Haagen} {...dim} />
			<Still id="CapaParte2Habibs" component={CapaParte2Habibs} {...dim} />
			<Still id="CapaParte2Apple" component={CapaParte2Apple} {...dim} />
			<Still id="CapaAnonimaAppleGrade" component={CapaAnonimaAppleGrade} width={W} height={1350} />
			{QUADROS_APPLE.map((q) => (
				<Still key={q.n} id={`AppleQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaLocaliza" component={AnonimaLocaliza} durationInFrames={TOTAL_LOCALIZA} fps={FPS_LOCALIZA} {...dim} />
			<Composition id="AnonimaLocalizaTT" component={AnonimaLocalizaTT} durationInFrames={TOTAL_LOCALIZA} fps={FPS_LOCALIZA} {...dim} />
			<Still id="CapaAnonimaLocaliza" component={CapaAnonimaLocaliza} {...dim} />
			<Still id="CapaAnonimaLocalizaGrade" component={CapaAnonimaLocalizaGrade} width={W} height={1350} />
			{QUADROS_LOCALIZA.map((q) => (
				<Still key={q.n} id={`LocalizaQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Localiza" component={CapaParte2Localiza} {...dim} />
			<Composition id="Parte2Localiza" component={Parte2Localiza} durationInFrames={TOTAL_LOCALIZA_P2} fps={FPS_LOCALIZA_P2} {...dim} />
			{QUADROS_LOCALIZA_P2.map((q) => (
				<Still key={q.n} id={`Localiza2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaItunes" component={AnonimaItunes} durationInFrames={TOTAL_ITUNES} fps={FPS_ITUNES} {...dim} />
			<Composition id="AnonimaItunesTT" component={AnonimaItunesTT} durationInFrames={TOTAL_ITUNES} fps={FPS_ITUNES} {...dim} />
			<Still id="CapaAnonimaItunes" component={CapaAnonimaItunes} {...dim} />
			<Still id="CapaAnonimaItunesGrade" component={CapaAnonimaItunesGrade} width={W} height={1350} />
			{QUADROS_ITUNES.map((q) => (
				<Still key={q.n} id={`ItunesQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Itunes" component={CapaParte2Itunes} {...dim} />
			<Composition id="Parte2Itunes" component={Parte2Itunes} durationInFrames={TOTAL_ITUNES_P2} fps={FPS_ITUNES_P2} {...dim} />
			{QUADROS_ITUNES_P2.map((q) => (
				<Still key={q.n} id={`Itunes2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaBarbie" component={AnonimaBarbie} durationInFrames={TOTAL_BARBIE} fps={FPS_BARBIE} {...dim} />
			<Composition id="AnonimaBarbieTT" component={AnonimaBarbieTT} durationInFrames={TOTAL_BARBIE} fps={FPS_BARBIE} {...dim} />
			<Composition id="AnonimaBarbie30" component={AnonimaBarbie30} durationInFrames={TOTAL_30} fps={FPS_30} {...dim} />
			<Composition id="AnonimaBarbieV2" component={AnonimaBarbieV2} durationInFrames={TOTAL_BARBIE_V2} fps={FPS_BARBIE_V2} {...dim} />
			{QUADROS_BARBIE_V2.map((q) => (
				<Still key={q.n} id={`BarbieV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaVictoriasSecretV2" component={AnonimaVictoriasSecretV2} durationInFrames={TOTAL_VS_V2} fps={FPS_VS_V2} {...dim} />
			<Composition id="AnonimaVictoriasSecretV2TT" component={AnonimaVictoriasSecretV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2BarbieV2" component={Parte2BarbieV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_BARBIE_P2V2.map((q) => (
				<Still key={q.n} id={`BarbieP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="Parte2VictoriasSecretV2" component={Parte2VictoriasSecretV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_VS_P2V2.map((q) => (
				<Still key={q.n} id={`VSP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2BarbieV2" component={CapaParte2BarbieV2} {...dim} />
			<Still id="CapaParte2VictoriasSecretV2" component={CapaParte2VictoriasSecretV2} {...dim} />
			<Composition id="AnonimaCocaCola" component={AnonimaCocaCola} durationInFrames={TOTAL_COCACOLA} fps={FPS_COCACOLA} {...dim} />
			<Composition id="AnonimaCocaColaTT" component={AnonimaCocaColaTT} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_COCACOLA_V2.map((q) => (
				<Still key={q.n} id={`CocaColaV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaCocaColaV3" component={AnonimaCocaColaV3} durationInFrames={TOTAL_COCACOLA_V3} fps={FPS_COCACOLA_V3} {...dim} />
			<Composition id="AnonimaCocaColaV3TT" component={AnonimaCocaColaV3TT} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_COCACOLA_V3_IG.map((q) => (
				<Still key={q.n} id={`CocaColaV3Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaCocaColaV3" component={CapaAnonimaCocaColaV3} {...dim} />
			<Still id="CapaAnonimaCocaColaV3Grade" component={CapaAnonimaCocaColaV3Grade} width={W} height={1350} />
			<Composition id="Parte2CocaColaV3" component={Parte2CocaColaV3} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_COCACOLA_P2V3.map((q) => (
				<Still key={q.n} id={`CocaColaP2V3Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2CocaColaV3" component={CapaParte2CocaColaV3} {...dim} />
			<Composition id="EscadaVespa" component={EscadaVespa} durationInFrames={TOTAL_ESCADA_VESPA} fps={FPS_ESCADA_VESPA} {...dim} />
			<Composition id="EscadaBoticarioV2" component={EscadaBoticarioV2} durationInFrames={TOTAL_ESCADA2} fps={FPS_ESCADA2} {...dim} />
			<Composition id="EscadaBoticario" component={EscadaBoticario} durationInFrames={TOTAL_ESCADA} fps={FPS_ESCADA} {...dim} />
			{BASE_ESCADA_BOTICARIO.map((q) => (
				<Still key={q.n} id={`EscadaQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaEscadaBoticario" component={CapaEscadaBoticario} {...dim} />
			<Still id="CapaEscadaVespa" component={CapaEscadaVespa} {...dim} />
			<Still id="CapaEscadaVespaGrade" component={CapaEscadaVespaGrade} width={W} height={1350} />
			<Still id="CapaEscadaBoticarioGrade" component={CapaEscadaBoticarioGrade} width={W} height={1350} />
			<Composition id="EscadaFord" component={EscadaFord} durationInFrames={TOTAL_ESCADA_FORD} fps={FPS_ESCADA_FORD} {...dim} />
			<Still id="CapaFordEscada" component={CapaFordEscada} {...dim} />
			<Still id="CapaFordEscadaGrade" component={CapaFordEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaHarley" component={EscadaHarley} durationInFrames={TOTAL_ESCADA_HARLEY} fps={FPS_ESCADA_HARLEY} {...dim} />
			<Still id="CapaHarleyEscada" component={CapaHarleyEscada} {...dim} />
			<Still id="CapaHarleyEscadaGrade" component={CapaHarleyEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaMcdonalds" component={EscadaMcdonalds} durationInFrames={TOTAL_ESCADA_MCDONALDS} fps={FPS_ESCADA_MCDONALDS} {...dim} />
			<Still id="CapaMcdonaldsEscada" component={CapaMcdonaldsEscada} {...dim} />
			<Still id="CapaMcdonaldsEscadaGrade" component={CapaMcdonaldsEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaXerox" component={EscadaXerox} durationInFrames={TOTAL_ESCADA_XEROX} fps={FPS_ESCADA_XEROX} {...dim} />
			<Still id="CapaXeroxEscada" component={CapaXeroxEscada} {...dim} />
			<Still id="CapaXeroxEscadaGrade" component={CapaXeroxEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaCasasBahia" component={EscadaCasasBahia} durationInFrames={TOTAL_ESCADA_CASASBAHIA} fps={FPS_ESCADA_CASASBAHIA} {...dim} />
			<Still id="CapaCasasBahiaEscada" component={CapaCasasBahiaEscada} {...dim} />
			<Still id="CapaCasasBahiaEscadaGrade" component={CapaCasasBahiaEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaLacoste" component={EscadaLacoste} durationInFrames={TOTAL_ESCADA_LACOSTE} fps={FPS_ESCADA_LACOSTE} {...dim} />
			<Still id="CapaLacosteEscada" component={CapaLacosteEscada} {...dim} />
			<Still id="CapaLacosteEscadaGrade" component={CapaLacosteEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaMagazineLuiza" component={EscadaMagazineLuiza} durationInFrames={TOTAL_ESCADA_MAGAZINELUIZA} fps={FPS_ESCADA_MAGAZINELUIZA} {...dim} />
			<Still id="CapaMagazineLuizaEscada" component={CapaMagazineLuizaEscada} {...dim} />
			<Still id="CapaMagazineLuizaEscadaGrade" component={CapaMagazineLuizaEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaJacuzzi" component={EscadaJacuzzi} durationInFrames={TOTAL_JACUZZI_ESCADA} fps={FPS_JACUZZI_ESCADA} {...dim} />
			<Still id="CapaJacuzziEscada" component={CapaJacuzziEscada} {...dim} />
			<Still id="CapaJacuzziEscadaGrade" component={CapaJacuzziEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaHonda" component={EscadaHonda} durationInFrames={TOTAL_HONDA_ESCADA} fps={FPS_HONDA_ESCADA} {...dim} />
			<Still id="CapaHondaEscada" component={CapaHondaEscada} {...dim} />
			<Still id="CapaHondaEscadaGrade" component={CapaHondaEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaLamborghini" component={EscadaLamborghini} durationInFrames={TOTAL_LAMBO_ESCADA} fps={FPS_LAMBO_ESCADA} {...dim} />
			<Still id="CapaLamborghiniEscada" component={CapaLamborghiniEscada} {...dim} />
			<Still id="CapaLamborghiniEscadaGrade" component={CapaLamborghiniEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaIntel" component={EscadaIntel} durationInFrames={TOTAL_INTEL_ESCADA} fps={FPS_INTEL_ESCADA} {...dim} />
			<Still id="CapaIntelEscada" component={CapaIntelEscada} {...dim} />
			<Still id="CapaIntelEscadaGrade" component={CapaIntelEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaSwatch" component={EscadaSwatch} durationInFrames={TOTAL_SWATCH_ESCADA} fps={FPS_SWATCH_ESCADA} {...dim} />
			<Still id="CapaSwatchEscada" component={CapaSwatchEscada} {...dim} />
			<Still id="CapaSwatchEscadaGrade" component={CapaSwatchEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaNatura" component={EscadaNatura} durationInFrames={TOTAL_NATURA_ESCADA} fps={FPS_NATURA_ESCADA} {...dim} />
			<Still id="CapaNaturaEscada" component={CapaNaturaEscada} {...dim} />
			<Still id="CapaNaturaEscadaGrade" component={CapaNaturaEscadaGrade} width={W} height={1350} />
			<Composition id="EscadaAirbus" component={EscadaAirbus} durationInFrames={TOTAL_AIRBUS_ESCADA} fps={FPS_AIRBUS_ESCADA} {...dim} />
			<Still id="CapaAirbusEscada" component={CapaAirbusEscada} {...dim} />
			<Still id="CapaAirbusEscadaGrade" component={CapaAirbusEscadaGrade} width={W} height={1350} />
			<Composition id="AnonimaPostit" component={AnonimaPostit} durationInFrames={TOTAL_POSTIT} fps={FPS_POSTIT} {...dim} />
			{BASE_POSTIT_V3.map((q) => (
				<Still key={q.n} id={`PostitQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaPostit" component={CapaAnonimaPostit} {...dim} />
			<Still id="CapaAnonimaPostitGrade" component={CapaAnonimaPostitGrade} width={W} height={1350} />
			<Composition id="AnonimaOBoticario" component={AnonimaOBoticario} durationInFrames={TOTAL_OBOTICARIO} fps={FPS_OBOTICARIO} {...dim} />
			{BASE_OBOTICARIO.map((q) => (
				<Still key={q.n} id={`OBoticarioQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaOBoticario" component={CapaAnonimaOBoticario} {...dim} />
			<Still id="CapaAnonimaOBoticarioGrade" component={CapaAnonimaOBoticarioGrade} width={W} height={1350} />
			<Composition id="AnonimaOBoticarioTT" component={AnonimaOBoticarioTT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2OBoticario" component={Parte2OBoticario} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_OBOTICARIO_P2.map((q) => (
				<Still key={q.n} id={`OBoticarioP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2OBoticario" component={CapaParte2OBoticario} {...dim} />
			<Composition id="AnonimaGillette" component={AnonimaGillette} durationInFrames={TOTAL_GILLETTE} fps={FPS_GILLETTE} {...dim} />
			{BASE_GILLETTE.map((q) => (
				<Still key={q.n} id={`GilletteQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaGillette" component={CapaAnonimaGillette} {...dim} />
			<Still id="CapaAnonimaGilletteGrade" component={CapaAnonimaGilletteGrade} width={W} height={1350} />
			<Composition id="AnonimaGilletteTT" component={AnonimaGilletteTT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Gillette" component={Parte2Gillette} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_GILLETTE_P2.map((q) => (
				<Still key={q.n} id={`GilletteP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Gillette" component={CapaParte2Gillette} {...dim} />
			<Composition id="AnonimaBicV3" component={AnonimaBicV3} durationInFrames={TOTAL_BIC_V3} fps={FPS_BIC_V3} {...dim} />
			<Composition id="AnonimaBicIG" component={AnonimaBicIG} durationInFrames={TOTAL_BIC_IG} fps={FPS_BIC_IG} {...dim} />
			<Composition id="AnonimaBicV3TT" component={AnonimaBicV3TT} durationInFrames={62 * 30} fps={30} {...dim} />
			{BASE_BIC_V3.map((q) => (
				<Still key={q.n} id={`BicV3Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			{BASE_BIC_IG.map((q) => (
				<Still key={q.n} id={`BicIGQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaBicV3" component={CapaAnonimaBicV3} {...dim} />
			<Still id="CapaAnonimaBicV3Grade" component={CapaAnonimaBicV3Grade} width={W} height={1350} />
			<Composition id="Parte2Bic" component={Parte2Bic} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_BIC_P2.map((q) => (
				<Still key={q.n} id={`BicP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Bic" component={CapaParte2Bic} {...dim} />
			<Composition id="AnonimaStarbucksOrigemV3" component={AnonimaStarbucksOrigemV3} durationInFrames={TOTAL_STARBUCKSORIGEM_V3} fps={FPS_STARBUCKSORIGEM_V3} {...dim} />
			<Composition id="AnonimaStarbucksOrigemV3TT" component={AnonimaStarbucksOrigemV3TT} durationInFrames={62 * 30} fps={30} {...dim} />
			{BASE_STARBUCKSORIGEM_V3.map((q) => (
				<Still key={q.n} id={`StarbucksOrigemV3Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaStarbucksOrigemV3" component={CapaAnonimaStarbucksOrigemV3} {...dim} />
			<Still id="CapaAnonimaStarbucksOrigemV3Grade" component={CapaAnonimaStarbucksOrigemV3Grade} width={W} height={1350} />
			<Composition id="Parte2StarbucksOrigem" component={Parte2StarbucksOrigem} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_STARBUCKSORIGEM_P2.map((q) => (
				<Still key={q.n} id={`StarbucksOrigemP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2StarbucksOrigem" component={CapaParte2StarbucksOrigem} {...dim} />
			<Composition id="AnonimaToyotaLexusV2" component={AnonimaToyotaLexusV2} durationInFrames={TOTAL_TOYOTALEXUS_V2} fps={FPS_TOYOTALEXUS_V2} {...dim} />
			<Composition id="AnonimaToyotaLexusV2TT" component={AnonimaToyotaLexusV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_TOYOTALEXUS_V2.map((q) => (
				<Still key={q.n} id={`ToyotaLexusV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaToyotaLexusV2" component={CapaAnonimaToyotaLexusV2} {...dim} />
			<Composition id="Parte2ToyotaLexusV2" component={Parte2ToyotaLexusV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_TOYOTALEXUS_P2V2.map((q) => (
				<Still key={q.n} id={`ToyotaLexusP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2ToyotaLexusV2" component={CapaParte2ToyotaLexusV2} {...dim} />
			<Composition id="AnonimaPlayboyV2" component={AnonimaPlayboyV2} durationInFrames={TOTAL_PLAYBOY_V2} fps={FPS_PLAYBOY_V2} {...dim} />
			{QUADROS_PLAYBOY_V2.map((q) => (
				<Still key={q.n} id={`PlayboyV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaPlayboy" component={CapaAnonimaPlayboy} {...dim} />
			<Still id="CapaParte2Playboy" component={CapaParte2Playboy} {...dim} />
			<Composition id="AnonimaPlayboyV3" component={AnonimaPlayboyV3} durationInFrames={TOTAL_PLAYBOY_V3} fps={FPS_PLAYBOY_V3} {...dim} />
			{BASE_PLAYBOY_V3.map((q) => (
				<Still key={q.n} id={`PlayboyV3Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaToyotaLexusV3" component={AnonimaToyotaLexusV3} durationInFrames={TOTAL_TOYOTALEXUS_V3} fps={FPS_TOYOTALEXUS_V3} {...dim} />
			{BASE_TOYOTALEXUS_V3.map((q) => (
				<Still key={q.n} id={`ToyotaLexusV3Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaToyotaLexusV3" component={CapaAnonimaToyotaLexusV3} {...dim} />
			<Composition id="AnonimaPlayboyV2TT" component={AnonimaPlayboyV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2PlayboyV2" component={Parte2PlayboyV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_PLAYBOY_P2V2.map((q) => (
				<Still key={q.n} id={`PlayboyP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaCocaCola" component={CapaAnonimaCocaCola} {...dim} />
			<Still id="CapaAnonimaCocaColaGrade" component={CapaAnonimaCocaColaGrade} width={W} height={1350} />
			<Composition id="Parte2CocaCola" component={Parte2CocaCola} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_COCACOLA_P2.map((q) => (
				<Still key={q.n} id={`CocaColaP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2CocaCola" component={CapaParte2CocaCola} {...dim} />
			<Composition id="AnonimaStarbucksV2" component={AnonimaStarbucksV2} durationInFrames={TOTAL_STARBUCKS} fps={FPS_STARBUCKS} {...dim} />
			<Composition id="AnonimaStarbucksV3" component={AnonimaStarbucksV3} durationInFrames={TOTAL_STARBUCKS_V3} fps={FPS_STARBUCKS_V3} {...dim} />
			{BASE_STARBUCKS_V3.map((q) => (
				<Still key={q.n} id={`StarbucksV3Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaStarbucksV3" component={CapaAnonimaStarbucksV3} {...dim} />
			<Still id="CapaAnonimaStarbucksV3Grade" component={CapaAnonimaStarbucksV3Grade} width={W} height={1350} />
			<Composition id="AnonimaStarbucksV2TT" component={AnonimaStarbucksV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_STARBUCKS_V2.map((q) => (
				<Still key={q.n} id={`StarbucksV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaStarbucks" component={CapaAnonimaStarbucks} {...dim} />
			<Still id="CapaAnonimaStarbucksGrade" component={CapaAnonimaStarbucksGrade} width={W} height={1350} />
			<Composition id="Parte2Starbucks" component={Parte2Starbucks} durationInFrames={TOTAL_STARBUCKS_P2} fps={FPS_STARBUCKS_P2} {...dim} />
			{QUADROS_STARBUCKS_P2.map((q) => (
				<Still key={q.n} id={`StarbucksP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Starbucks" component={CapaParte2Starbucks} {...dim} />
			<Composition id="AnonimaBarbieV2TT" component={AnonimaBarbieV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_VS_V2.map((q) => (
				<Still key={q.n} id={`VSV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaBarbie" component={CapaAnonimaBarbie} {...dim} />
			<Still id="CapaAnonimaBarbieGrade" component={CapaAnonimaBarbieGrade} width={W} height={1350} />
			{QUADROS_BARBIE.map((q) => (
				<Still key={q.n} id={`BarbieQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Barbie" component={CapaParte2Barbie} {...dim} />
			<Composition id="Parte2Barbie" component={Parte2Barbie} durationInFrames={TOTAL_BARBIE_P2} fps={FPS_BARBIE_P2} {...dim} />
			{QUADROS_BARBIE_P2.map((q) => (
				<Still key={q.n} id={`Barbie2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaVictoriasSecret" component={AnonimaVictoriasSecret} durationInFrames={TOTAL_VICTORIASSECRET} fps={FPS_VICTORIASSECRET} {...dim} />
			<Composition id="AnonimaVictoriasSecretTT" component={AnonimaVictoriasSecretTT} durationInFrames={TOTAL_VICTORIASSECRET} fps={FPS_VICTORIASSECRET} {...dim} />
			<Composition id="AnonimaVictoriasSecret30" component={AnonimaVictoriasSecret30} durationInFrames={TOTAL_30} fps={FPS_30} {...dim} />
			<Still id="CapaAnonimaVictoriasSecret" component={CapaAnonimaVictoriasSecret} {...dim} />
			<Still id="CapaAnonimaVictoriasSecretGrade" component={CapaAnonimaVictoriasSecretGrade} width={W} height={1350} />
			{QUADROS_VICTORIASSECRET.map((q) => (
				<Still key={q.n} id={`VictoriasSecretQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2VictoriasSecret" component={CapaParte2VictoriasSecret} {...dim} />
			<Composition id="VictoriasSecretP2" component={VictoriasSecretP2} durationInFrames={TOTAL_VICTORIASSECRET_P2} fps={FPS_VICTORIASSECRET_P2} {...dim} />
			{QUADROS_VICTORIASSECRET_P2.map((q) => (
				<Still key={q.n} id={`VictoriasSecret2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="Parte2Apple" component={Parte2Apple} durationInFrames={TOTAL_APPLE_P2} fps={FPS_APPLE_P2} {...dim} />
			{QUADROS_APPLE_P2.map((q) => (
				<Still key={q.n} id={`Apple2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="Parte2Habibs" component={Parte2Habibs} durationInFrames={TOTAL_HABIBS_P2} fps={FPS_HABIBS_P2} {...dim} />
			{QUADROS_HABIBS_P2.map((q) => (
				<Still key={q.n} id={`Habibs2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="Parte2Gatorade" component={Parte2Gatorade} durationInFrames={TOTAL_GATORADE_P2} fps={FPS_GATORADE_P2} {...dim} />
			{QUADROS_GATORADE_P2.map((q) => (
				<Still key={q.n} id={`Gatorade2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="Parte2Haagen" component={Parte2Haagen} durationInFrames={TOTAL_HAAGEN_P2} fps={FPS_HAAGEN_P2} {...dim} />
			{QUADROS_HAAGEN_P2.map((q) => (
				<Still key={q.n} id={`Haagen2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="OriginalPilates" component={OriginalPilates} durationInFrames={TOTAL_PILATES} fps={FPS_PILATES} {...dim} />
			<Still id="CapaOriginalPilates" component={CapaOriginalPilates} {...dim} />
			<Still id="CapaOriginalPilatesGrade" component={CapaOriginalPilatesGrade} width={W} height={1350} />
			{QUADROS_PILATES.map((q) => (
				<Still key={q.n} id={`PilatesQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaOriginalNike" component={CapaOriginalNike} {...dim} />
			<Still id="CapaOriginalNikeGrade" component={CapaOriginalNikeGrade} width={W} height={1350} />
			<Still id="CapaAnonimaEp18" component={CapaAnonimaEp18} {...dim} />
			<Still id="CapaAnonimaEp18Grade" component={CapaAnonimaEp18Grade} width={W} height={1350} />
			<Still id="PistasNintendo1" component={PistaSlide1} width={SW} height={SH} />
			<Still id="PistasNintendo2" component={PistaSlide2} width={SW} height={SH} />
			<Still id="PistasNintendo3" component={PistaSlide3} width={SW} height={SH} />
			<Still id="PistasNintendo4" component={PistaSlide4} width={SW} height={SH} />
			<Still id="PistasNintendo5" component={PistaSlide5} width={SW} height={SH} />
			<Still id="PistasHavaianas1" component={HavSlide1} width={SW} height={SH} />
			<Still id="PistasHavaianas2" component={HavSlide2} width={SW} height={SH} />
			<Still id="PistasHavaianas3" component={HavSlide3} width={SW} height={SH} />
			<Still id="PistasHavaianas4" component={HavSlide4} width={SW} height={SH} />
			<Still id="PistasHavaianas5" component={HavSlide5} width={SW} height={SH} />
			<Still id="PistasJeep1" component={JeepSlide1} width={SW} height={SH} />
			<Still id="PistasJeep2" component={JeepSlide2} width={SW} height={SH} />
			<Still id="PistasJeep3" component={JeepSlide3} width={SW} height={SH} />
			<Still id="PistasJeep4" component={JeepSlide4} width={SW} height={SH} />
			<Still id="PistasJeep5" component={JeepSlide5} width={SW} height={SH} />
			<Still id="PistasNintendoPrancha" component={PranchaPistasNintendo} width={2600} height={920} />
			<Still id="FichaPersonagens" component={FichaPersonagens} {...dim} />
			{QUADROS.map((q) => (
				<Still key={q.n} id={`Quadro${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			{QUADROS_EP18.map((q) => (
				<Still key={q.n} id={`Ep18Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still
				id="Ep18PranchaA"
				component={() => <Prancha titulo="Anônima · roteiro v3" parte="parte 1 de 2" quadros={QUADROS_EP18.slice(0, 8)} />}
				width={1760}
				height={1960}
			/>
			<Still
				id="Ep18PranchaB"
				component={() => <Prancha titulo="Anônima · roteiro v3" parte="parte 2 de 2" quadros={QUADROS_EP18.slice(8)} />}
				width={1760}
				height={1960}
			/>
			{QUADROS_NIKE.map((q) => (
				<Still key={q.n} id={`NikeQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still
				id="NikePranchaA"
				component={() => <Prancha titulo="Original Nike · roteiro aprovado" parte="parte 1 de 2" quadros={QUADROS_NIKE.slice(0, 8)} />}
				width={1760}
				height={1960}
			/>
			<Still
				id="NikePranchaB"
				component={() => <Prancha titulo="Original Nike · roteiro aprovado" parte="parte 2 de 2" quadros={QUADROS_NIKE.slice(8)} />}
				width={1760}
				height={1960}
			/>
			<Still id="Ep18Estilos" component={PranchaEstilos} width={1760} height={2500} />
			{[
				["EstB1", EstB1], ["EstB7", EstB7], ["EstB13", EstB13],
				["EstC1", EstC1], ["EstC7", EstC7], ["EstC13", EstC13],
				["EstD1", EstD1], ["EstD7", EstD7], ["EstD13", EstD13],
			].map(([id, C]) => (
				<Still key={id as string} id={id as string} component={C as React.FC} {...dim} />
			))}
			<Still id="PranchaA" component={PranchaA} width={1760} height={1960} />
			<Still id="PranchaB" component={PranchaB} width={1760} height={1960} />
			<Still id="LogoOpcoes" component={LogoOpcoes} width={1700} height={1900} />
			<Still id="LogoZona" component={LogoZona} {...dim} />
			<Still id="FotoPerfil" component={FotoPerfil} width={1080} height={1080} />
			<Still id="FotoPerfilMarinho" component={FotoPerfilMarinho} width={1080} height={1080} />
			<Composition id="AnonimaMcdonaldsV2" component={AnonimaMcdonaldsV2} durationInFrames={TOTAL_MCDONALDS_V2} fps={FPS_MCDONALDS_V2} {...dim} />
			{BASE_MCDONALDS_V2.map((q) => (
				<Still key={q.n} id={`McdonaldsV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaMcdonaldsV2" component={CapaAnonimaMcdonaldsV2} {...dim} />
			<Still id="CapaAnonimaMcdonaldsV2Grade" component={CapaAnonimaMcdonaldsV2Grade} width={W} height={1350} />
			<Composition id="AnonimaMcdonaldsV2TT" component={AnonimaMcdonaldsV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Still id="CapaParte2McdonaldsV2" component={CapaParte2McdonaldsV2} {...dim} />
			<Composition id="Parte2McdonaldsV2" component={Parte2McdonaldsV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_MCDONALDS_P2V2.map((q) => (
				<Still key={q.n} id={`McdonaldsP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaKleenexV2" component={AnonimaKleenexV2} durationInFrames={TOTAL_KLEENEX_V2} fps={FPS_KLEENEX_V2} {...dim} />
			{BASE_KLEENEX_V2.map((q) => (
				<Still key={q.n} id={`KleenexV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaKleenexV2" component={CapaAnonimaKleenexV2} {...dim} />
			<Still id="CapaAnonimaKleenexV2Grade" component={CapaAnonimaKleenexV2Grade} width={W} height={1350} />
			<Composition id="AnonimaKleenexV2TT" component={AnonimaKleenexV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Still id="CapaParte2KleenexV2" component={CapaParte2KleenexV2} {...dim} />
			<Composition id="Parte2KleenexV2" component={Parte2KleenexV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_KLEENEX_P2V2.map((q) => (
				<Still key={q.n} id={`KleenexP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaLiquidPaperV2" component={AnonimaLiquidPaperV2} durationInFrames={TOTAL_LIQUIDPAPER_V2} fps={FPS_LIQUIDPAPER_V2} {...dim} />
			{BASE_LIQUIDPAPER_V2.map((q) => (
				<Still key={q.n} id={`LiquidPaperV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaLiquidPaperV2" component={CapaAnonimaLiquidPaperV2} {...dim} />
			<Still id="CapaAnonimaLiquidPaperV2Grade" component={CapaAnonimaLiquidPaperV2Grade} width={W} height={1350} />
			<Composition id="AnonimaLiquidPaperV2TT" component={AnonimaLiquidPaperV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Still id="CapaParte2LiquidPaperV2" component={CapaParte2LiquidPaperV2} {...dim} />
			<Composition id="Parte2LiquidPaperV2" component={Parte2LiquidPaperV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_LIQUIDPAPER_P2V2.map((q) => (
				<Still key={q.n} id={`LiquidPaperP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaGates" component={AnonimaGates} durationInFrames={TOTAL_GATES} fps={FPS_GATES} {...dim} />
			{BASE_GATES.map((q) => (
				<Still key={q.n} id={`GatesQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaGates" component={CapaAnonimaGates} {...dim} />
			<Still id="CapaAnonimaGatesGrade" component={CapaAnonimaGatesGrade} width={W} height={1350} />
			<Composition id="AnonimaGatesTT" component={AnonimaGatesTT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Gates" component={Parte2Gates} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_GATES_P2.map((q) => (
				<Still key={q.n} id={`GatesP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Gates" component={CapaParte2Gates} {...dim} />
			<Composition id="AnonimaIpod" component={AnonimaIpod} durationInFrames={TOTAL_IPOD} fps={FPS_IPOD} {...dim} />
			{BASE_IPOD.map((q) => (
				<Still key={q.n} id={`IpodQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaIpod" component={CapaAnonimaIpod} {...dim} />
			<Still id="CapaAnonimaIpodGrade" component={CapaAnonimaIpodGrade} width={W} height={1350} />
			<Composition id="AnonimaIpodTT" component={AnonimaIpodTT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Ipod" component={Parte2Ipod} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_IPOD_P2.map((q) => (
				<Still key={q.n} id={`IpodP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Ipod" component={CapaParte2Ipod} {...dim} />
			<Composition id="AnonimaLevi" component={AnonimaLevi} durationInFrames={TOTAL_LEVI} fps={FPS_LEVI} {...dim} />
			{BASE_LEVI.map((q) => (
				<Still key={q.n} id={`LeviQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaLevi" component={CapaAnonimaLevi} {...dim} />
			<Still id="CapaAnonimaLeviGrade" component={CapaAnonimaLeviGrade} width={W} height={1350} />
			<Composition id="AnonimaLeviTT" component={AnonimaLeviTT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Levi" component={Parte2Levi} durationInFrames={TOTAL_LEVI_P2} fps={FPS_LEVI_P2} {...dim} />
			{BASE_LEVI_P2.map((q) => (
				<Still key={q.n} id={`LeviP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Levi" component={CapaParte2Levi} {...dim} />
			<Composition id="AnonimaDisneyV2" component={AnonimaDisneyV2} durationInFrames={TOTAL_DISNEY_V2} fps={FPS_DISNEY_V2} {...dim} />
			{BASE_DISNEY_V2.map((q) => (
				<Still key={q.n} id={`DisneyV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaDisneyV2" component={CapaAnonimaDisneyV2} {...dim} />
			<Still id="CapaAnonimaDisneyV2Grade" component={CapaAnonimaDisneyV2Grade} width={W} height={1350} />
			<Still id="CapaParte2DisneyV2" component={CapaParte2DisneyV2} {...dim} />
			<Composition id="AnonimaDisneyV2TT" component={AnonimaDisneyV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2DisneyV2" component={Parte2DisneyV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_DISNEY_P2V2.map((q) => (
				<Still key={q.n} id={`DisneyP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Composition id="AnonimaSadiaV2" component={AnonimaSadiaV2} durationInFrames={TOTAL_SADIA_V2} fps={FPS_SADIA_V2} {...dim} />
			{BASE_SADIA_V2.map((q) => (
				<Still key={q.n} id={`SadiaV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaSadiaV2" component={CapaAnonimaSadiaV2} {...dim} />
			<Still id="CapaAnonimaSadiaV2Grade" component={CapaAnonimaSadiaV2Grade} width={W} height={1350} />
			<Composition id="AnonimaSadiaV2TT" component={AnonimaSadiaV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2SadiaV2" component={Parte2SadiaV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_SADIA_P2V2.map((q) => (
				<Still key={q.n} id={`SadiaP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2SadiaV2" component={CapaParte2SadiaV2} {...dim} />
			<Composition id="AnonimaAppleDellV2" component={AnonimaAppleDellV2} durationInFrames={TOTAL_APPLEDELL_V2} fps={FPS_APPLEDELL_V2} {...dim} />
			<Composition id="AnonimaAppleDellV2TT" component={AnonimaAppleDellV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			{BASE_APPLEDELL_V2.map((q) => (
				<Still key={q.n} id={`AppleDellV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaAppleDellV2" component={CapaAnonimaAppleDellV2} {...dim} />
			<Still id="CapaAnonimaAppleDellV2Grade" component={CapaAnonimaAppleDellV2Grade} width={W} height={1350} />
			<Composition id="Parte2AppleDellV2" component={Parte2AppleDellV2} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_APPLEDELL_P2V2.map((q) => (
				<Still key={q.n} id={`AppleDellP2V2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2AppleDellV2" component={CapaParte2AppleDellV2} {...dim} />
			<Composition id="AnonimaMelittaV2" component={AnonimaMelittaV2} durationInFrames={TOTAL_MELITTA} fps={FPS_MELITTA} {...dim} />
			{BASE_MELITTA_V2.map((q) => (
				<Still key={q.n} id={`MelittaV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaMelitta" component={CapaAnonimaMelitta} {...dim} />
			<Still id="CapaAnonimaMelittaGrade" component={CapaAnonimaMelittaGrade} width={W} height={1350} />
			<Composition id="AnonimaMelittaV2TT" component={AnonimaMelittaV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Melitta" component={Parte2Melitta} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_MELITTA_P2.map((q) => (
				<Still key={q.n} id={`MelittaP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Melitta" component={CapaParte2Melitta} {...dim} />
			<Composition id="AnonimaSonyV2" component={AnonimaSonyV2} durationInFrames={TOTAL_SONY} fps={FPS_SONY} {...dim} />
			{BASE_SONY_V2.map((q) => (
				<Still key={q.n} id={`SonyV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaSony" component={CapaAnonimaSony} {...dim} />
			<Still id="CapaAnonimaSonyGrade" component={CapaAnonimaSonyGrade} width={W} height={1350} />
			<Composition id="AnonimaSonyV2TT" component={AnonimaSonyV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Sony" component={Parte2Sony} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_SONY_P2.map((q) => (
				<Still key={q.n} id={`SonyP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Sony" component={CapaParte2Sony} {...dim} />
			<Composition id="AnonimaPradaV2" component={AnonimaPradaV2} durationInFrames={TOTAL_PRADA} fps={FPS_PRADA} {...dim} />
			{BASE_PRADA_V2.map((q) => (
				<Still key={q.n} id={`PradaV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaPrada" component={CapaAnonimaPrada} {...dim} />
			<Still id="CapaAnonimaPradaGrade" component={CapaAnonimaPradaGrade} width={W} height={1350} />
			<Composition id="AnonimaPradaV2TT" component={AnonimaPradaV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Prada" component={Parte2Prada} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_PRADA_P2V2.map((q) => (
				<Still key={q.n} id={`PradaP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Prada" component={CapaParte2Prada} {...dim} />
			<Composition id="AnonimaYoutube" component={AnonimaYoutube} durationInFrames={TOTAL_YOUTUBE} fps={FPS_YOUTUBE} {...dim} />
			<Composition id="AnonimaYoutubeTT" component={AnonimaYoutubeTT} durationInFrames={62 * 30} fps={30} {...dim} />
			{BASE_YOUTUBE.map((q) => (
				<Still key={q.n} id={`YoutubeQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaYoutube" component={CapaAnonimaYoutube} {...dim} />
			<Still id="CapaAnonimaYoutubeGrade" component={CapaAnonimaYoutubeGrade} width={W} height={1350} />
			<Composition id="Parte2Youtube" component={Parte2Youtube} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_YOUTUBE_P2.map((q) => (
				<Still key={q.n} id={`YoutubeP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Youtube" component={CapaParte2Youtube} {...dim} />
			<Composition id="AnonimaMonopolyV2" component={AnonimaMonopolyV2} durationInFrames={TOTAL_MONOPOLY} fps={FPS_MONOPOLY} {...dim} />
			{BASE_MONOPOLY_V2.map((q) => (
				<Still key={q.n} id={`MonopolyV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaMonopoly" component={CapaAnonimaMonopoly} {...dim} />
			<Still id="CapaAnonimaMonopolyGrade" component={CapaAnonimaMonopolyGrade} width={W} height={1350} />
			<Composition id="AnonimaMonopolyV2TT" component={AnonimaMonopolyV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Monopoly" component={Parte2Monopoly} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_MONOPOLY_P2.map((q) => (
				<Still key={q.n} id={`MonopolyP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Monopoly" component={CapaParte2Monopoly} {...dim} />
			<Composition id="AnonimaAvonV2" component={AnonimaAvonV2} durationInFrames={TOTAL_AVON} fps={FPS_AVON} {...dim} />
			{BASE_AVON_V2.map((q) => (
				<Still key={q.n} id={`AvonV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaAvon" component={CapaAnonimaAvon} {...dim} />
			<Still id="CapaAnonimaAvonGrade" component={CapaAnonimaAvonGrade} width={W} height={1350} />
			<Composition id="AnonimaAvonV2TT" component={AnonimaAvonV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Avon" component={Parte2Avon} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_AVON_P2.map((q) => (
				<Still key={q.n} id={`AvonP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Avon" component={CapaParte2Avon} {...dim} />
			<Composition id="AnonimaMaspV2" component={AnonimaMaspV2} durationInFrames={TOTAL_MASP} fps={FPS_MASP} {...dim} />
			{BASE_MASP_V2.map((q) => (
				<Still key={q.n} id={`MaspV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaMasp" component={CapaAnonimaMasp} {...dim} />
			<Still id="CapaAnonimaMaspGrade" component={CapaAnonimaMaspGrade} width={W} height={1350} />
			<Composition id="AnonimaMaspV2TT" component={AnonimaMaspV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Masp" component={Parte2Masp} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_MASP_P2V2.map((q) => (
				<Still key={q.n} id={`MaspP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Masp" component={CapaParte2Masp} {...dim} />
			<Composition id="AnonimaRodizio" component={AnonimaRodizio} durationInFrames={TOTAL_RODIZIO} fps={FPS_RODIZIO} {...dim} />
			{BASE_RODIZIO.map((q) => (
				<Still key={q.n} id={`RodizioQ${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaRodizio" component={CapaAnonimaRodizio} {...dim} />
			<Still id="CapaAnonimaRodizioGrade" component={CapaAnonimaRodizioGrade} width={W} height={1350} />
			<Composition id="AnonimaRodizioTT" component={AnonimaRodizioTT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Rodizio" component={Parte2Rodizio} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_RODIZIO_P2.map((q) => (
				<Still key={q.n} id={`RodizioP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Rodizio" component={CapaParte2Rodizio} {...dim} />
			<Composition id="AnonimaMichelangeloV2" component={AnonimaMichelangeloV2} durationInFrames={TOTAL_MICHELANGELO} fps={FPS_MICHELANGELO} {...dim} />
			{BASE_MICHELANGELO_V2.map((q) => (
				<Still key={q.n} id={`MichelangeloV2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaAnonimaMichelangelo" component={CapaAnonimaMichelangelo} {...dim} />
			<Still id="CapaAnonimaMichelangeloGrade" component={CapaAnonimaMichelangeloGrade} width={W} height={1350} />
			<Composition id="AnonimaMichelangeloV2TT" component={AnonimaMichelangeloV2TT} durationInFrames={62 * 30} fps={30} {...dim} />
			<Composition id="Parte2Michelangelo" component={Parte2Michelangelo} durationInFrames={62 * 30} fps={30} {...dim} />
			{QUADROS_MICHELANGELO_P2V2.map((q) => (
				<Still key={q.n} id={`MichelangeloP2Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="CapaParte2Michelangelo" component={CapaParte2Michelangelo} {...dim} />
		</>
	);
};
