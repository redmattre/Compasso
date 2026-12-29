# =============================================================================
#  Compasso — plugin a partire da un export C++ di RNBO e da un'interfaccia web
#
#  Questo progetto contiene SOLO lo strato che tiene insieme le due cose.
#  Non contiene DSP (sta nell'export RNBO) e non contiene interfaccia (sta
#  nella cartella user-interface). Quando cambia il patcher o cambia la UI,
#  qui dentro non si tocca niente: si ricompila e basta.
#
#  Dove stanno le cose, nel progetto:
#    ../export   l'export C++ di RNBO          (-DCOMPASSO_EXPORT_DIR per cambiarlo)
#    ../ui       l'interfaccia, con index.html (-DCOMPASSO_UI_DIR)
#  JUCE non sta nel progetto: viene scaricato da solo alla prima
#  configurazione, alla versione fissata qui sotto. Chi ne ha gia' una copia
#  puo' indicarla con -DCOMPASSO_JUCE_DIR e saltare lo scaricamento.
# =============================================================================
cmake_minimum_required(VERSION 3.22)

set(CMAKE_BUILD_TYPE Release CACHE STRING "Debug oppure Release")
# Mac: di default si compila per il processore di questa macchina, che dimezza
# i tempi. Per un binario unico Intel + Apple Silicon da dare ad altri:
#   -DCMAKE_OSX_ARCHITECTURES="x86_64;arm64"
set(CMAKE_OSX_DEPLOYMENT_TARGET "11.0" CACHE STRING "")

project(Compasso VERSION 0.1.0)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

set(COMPASSO_EXPORT_DIR "${CMAKE_CURRENT_LIST_DIR}/../export" CACHE PATH
    "Cartella dell'export C++ di RNBO (contiene description.json e la cartella rnbo/)")
set(COMPASSO_UI_DIR "${CMAKE_CURRENT_LIST_DIR}/../ui" CACHE PATH
    "Cartella dell'interfaccia web (contiene index.html)")
set(COMPASSO_JUCE_DIR "" CACHE PATH
    "Una copia di JUCE 8 gia' presente sul disco. Vuoto = la scarico io")
set(COMPASSO_JUCE_VERSION "8.0.12" CACHE STRING
    "La versione di JUCE da scaricare. E' quella con cui il plugin e' stato provato: cambiarla e' una scelta, non una formalita'")
set(COMPASSO_PLUGIN_NAME "Compasso" CACHE STRING "Nome con cui il plugin compare nella DAW")
set(COMPASSO_PLUGIN_CODE "Cmp0" CACHE STRING "Codice di 4 caratteri, almeno una maiuscola. Cambiarlo = plugin diverso per la DAW")
option(COMPASSO_UI_DEV "Carica l'interfaccia da http://localhost:3000 invece che dal pacchetto (solo sviluppo)" OFF)

# --- controlli: meglio un messaggio chiaro qui che un errore oscuro dopo -------
get_filename_component(COMPASSO_EXPORT_DIR "${COMPASSO_EXPORT_DIR}" ABSOLUTE)
get_filename_component(COMPASSO_UI_DIR     "${COMPASSO_UI_DIR}"     ABSOLUTE)

if(NOT EXISTS "${COMPASSO_EXPORT_DIR}/description.json" OR NOT EXISTS "${COMPASSO_EXPORT_DIR}/rnbo/RNBO.cpp")
  message(FATAL_ERROR
    "\nNon trovo un export RNBO in:\n  ${COMPASSO_EXPORT_DIR}\n"
    "Deve contenere description.json e la cartella rnbo/.\n"
    "Esporta il patcher da Max (C++ Source Code Export) e indica la cartella con\n"
    "  -DCOMPASSO_EXPORT_DIR=/percorso/della/cartella\n")
endif()
if(NOT EXISTS "${COMPASSO_UI_DIR}/index.html")
  message(FATAL_ERROR "\nNon trovo l'interfaccia (index.html) in:\n  ${COMPASSO_UI_DIR}\nIndicala con -DCOMPASSO_UI_DIR=...\n")
endif()
if(COMPASSO_JUCE_DIR)
  get_filename_component(COMPASSO_JUCE_DIR "${COMPASSO_JUCE_DIR}" ABSOLUTE)
  if(NOT EXISTS "${COMPASSO_JUCE_DIR}/CMakeLists.txt")
    message(FATAL_ERROR "\nNon trovo JUCE in:\n  ${COMPASSO_JUCE_DIR}\nCorreggi -DCOMPASSO_JUCE_DIR, oppure toglilo e lo scarico io.\n")
  endif()
endif()

# Il file con la classe generata si chiama come hai chiamato l'export in Max.
# Non lo voglio sapere: nella cartella ce n'e' uno solo, prendo quello.
file(GLOB _rnbo_cpp "${COMPASSO_EXPORT_DIR}/*.cpp")
list(FILTER _rnbo_cpp EXCLUDE REGEX "_binary\\.cpp$")
list(LENGTH _rnbo_cpp _n)
if(NOT _n EQUAL 1)
  message(FATAL_ERROR
    "\nIn ${COMPASSO_EXPORT_DIR} mi aspetto UN solo file .cpp generato da RNBO, ne trovo ${_n}:\n  ${_rnbo_cpp}\n"
    "Probabilmente hai esportato due volte nella stessa cartella con due nomi diversi: cancella quello vecchio.\n")
endif()
list(GET _rnbo_cpp 0 RNBO_CLASS_FILE)
file(GLOB RNBO_BINARY_DATA_FILE "${COMPASSO_EXPORT_DIR}/*_binary.cpp")
set(RNBO_CPP_DIR "${COMPASSO_EXPORT_DIR}/rnbo")
message(STATUS "Compasso: export RNBO  = ${RNBO_CLASS_FILE}")
message(STATUS "Compasso: interfaccia  = ${COMPASSO_UI_DIR}")

# description.json e presets.json diventano un header: e' da li' che l'adapter
# di Cycling legge parametri, canali e uscite a messaggi.
include("${RNBO_CPP_DIR}/cmake/RNBODescriptionHeader.cmake")
set(DESCRIPTION_INCLUDE_DIR "${CMAKE_BINARY_DIR}/include")
rnbo_write_description_header_if_exists("${COMPASSO_EXPORT_DIR}/description.json" "${DESCRIPTION_INCLUDE_DIR}" "${COMPASSO_EXPORT_DIR}/presets.json")
include_directories("${DESCRIPTION_INCLUDE_DIR}")

if(COMPASSO_JUCE_DIR)
  message(STATUS "Compasso: JUCE         = ${COMPASSO_JUCE_DIR}")
  add_subdirectory("${COMPASSO_JUCE_DIR}" "${CMAKE_BINARY_DIR}/juce" EXCLUDE_FROM_ALL)
else()
  message(STATUS "Compasso: JUCE         = scarico la ${COMPASSO_JUCE_VERSION} (solo la prima volta, serve la rete)")
  include(FetchContent)
  FetchContent_Declare(juce
    GIT_REPOSITORY https://github.com/juce-framework/JUCE.git
    GIT_TAG        ${COMPASSO_JUCE_VERSION}
    GIT_SHALLOW    TRUE)
  FetchContent_MakeAvailable(juce)
endif()

# --- l'interfaccia: tutta la cartella in un solo zip, incluso nel binario -----
# Uno zip e non un elenco di file: cosi' aggiungere un .js, un font o
# un'immagine alla UI non richiede di toccare questo file, e i percorsi
# relativi (css/, js/, fonts/) restano quelli veri.
file(GLOB_RECURSE _ui_files RELATIVE "${COMPASSO_UI_DIR}" CONFIGURE_DEPENDS "${COMPASSO_UI_DIR}/*")
list(FILTER _ui_files EXCLUDE REGEX "(^|/)\\.")          # .DS_Store, .git ...
set(_ui_deps "")
foreach(f IN LISTS _ui_files)
  list(APPEND _ui_deps "${COMPASSO_UI_DIR}/${f}")
endforeach()
set(COMPASSO_UI_ZIP "${CMAKE_BINARY_DIR}/globo_ui.zip")
add_custom_command(
  OUTPUT "${COMPASSO_UI_ZIP}"
  COMMAND "${CMAKE_COMMAND}" -E rm -f "${COMPASSO_UI_ZIP}"
  COMMAND "${CMAKE_COMMAND}" -E tar cf "${COMPASSO_UI_ZIP}" --format=zip -- ${_ui_files}
  WORKING_DIRECTORY "${COMPASSO_UI_DIR}"
  DEPENDS ${_ui_deps}
  COMMENT "Impacchetto l'interfaccia"
  VERBATIM)
juce_add_binary_data(GloboUIData
  NAMESPACE GloboUIData
  HEADER_NAME GloboUIData.h
  SOURCES "${COMPASSO_UI_ZIP}")

# --- i preset di fabbrica: la cartella presets/ in un solo zip, nel binario --
# Stessa idea dell'interfaccia: aggiungere un preset (o una cartella, cioe'
# una categoria) non richiede di toccare questo file.
set(COMPASSO_PRESETS_DIR "${CMAKE_CURRENT_LIST_DIR}/../presets" CACHE PATH
    "Cartella dei preset di fabbrica (una sottocartella per categoria)")
get_filename_component(COMPASSO_PRESETS_DIR "${COMPASSO_PRESETS_DIR}" ABSOLUTE)
file(GLOB_RECURSE _preset_files RELATIVE "${COMPASSO_PRESETS_DIR}" CONFIGURE_DEPENDS "${COMPASSO_PRESETS_DIR}/*")
list(FILTER _preset_files EXCLUDE REGEX "(^|/)\\.")
if(NOT _preset_files)
  message(FATAL_ERROR "\nLa cartella dei preset e' vuota o manca:\n  ${COMPASSO_PRESETS_DIR}\n(deve esserci almeno il README.md)\n")
endif()
set(_preset_deps "")
foreach(f IN LISTS _preset_files)
  list(APPEND _preset_deps "${COMPASSO_PRESETS_DIR}/${f}")
endforeach()
set(COMPASSO_PRESETS_ZIP "${CMAKE_BINARY_DIR}/compasso_presets.zip")
add_custom_command(
  OUTPUT "${COMPASSO_PRESETS_ZIP}"
  COMMAND "${CMAKE_COMMAND}" -E rm -f "${COMPASSO_PRESETS_ZIP}"
  COMMAND "${CMAKE_COMMAND}" -E tar cf "${COMPASSO_PRESETS_ZIP}" --format=zip -- ${_preset_files}
  WORKING_DIRECTORY "${COMPASSO_PRESETS_DIR}"
  DEPENDS ${_preset_deps}
  COMMENT "Impacchetto i preset di fabbrica"
  VERBATIM)
juce_add_binary_data(CompassoPresetData
  NAMESPACE CompassoPresetData
  HEADER_NAME CompassoPresetData.h
  SOURCES "${COMPASSO_PRESETS_ZIP}")

# --- il plugin ---------------------------------------------------------------
set(_formats VST3)

juce_add_plugin(CompassoPlugin
  COMPANY_NAME "Tempo Reale"
  PLUGIN_MANUFACTURER_CODE "TmpR"
  PLUGIN_CODE "${COMPASSO_PLUGIN_CODE}"
  PRODUCT_NAME "${COMPASSO_PLUGIN_NAME}"
  FORMATS ${_formats}
  IS_SYNTH FALSE
  NEEDS_MIDI_INPUT FALSE
  NEEDS_MIDI_OUTPUT FALSE
  IS_MIDI_EFFECT FALSE
  EDITOR_WANTS_KEYBOARD_FOCUS TRUE      # la UI ha campi in cui si digita
  COPY_PLUGIN_AFTER_BUILD FALSE
  VST3_CATEGORIES Fx Spatial
  NEEDS_WEB_BROWSER TRUE                # Linux
  NEEDS_WEBVIEW2 TRUE)                  # Windows

target_sources(CompassoPlugin PRIVATE
  "${RNBO_CPP_DIR}/adapters/juce/RNBO_JuceAudioProcessor.cpp"
  "${RNBO_CPP_DIR}/adapters/juce/RNBO_JuceAudioProcessorEditor.cpp"
  "${RNBO_CPP_DIR}/RNBO.cpp"
  "${RNBO_CLASS_FILE}"
  ${RNBO_BINARY_DATA_FILE}
  src/Plugin.cpp
  src/GloboProcessor.cpp
  src/GloboEditor.cpp
  src/GloboPresets.cpp
  src/GloboSync.cpp)

# l'adapter di Cycling include <JuceHeader.h>
juce_generate_juce_header(CompassoPlugin)

target_include_directories(CompassoPlugin PRIVATE
  "${RNBO_CPP_DIR}"
  "${RNBO_CPP_DIR}/src"
  "${RNBO_CPP_DIR}/common"
  "${RNBO_CPP_DIR}/adapters/juce"
  "${RNBO_CPP_DIR}/src/3rdparty"
  src)

target_compile_definitions(CompassoPlugin PUBLIC
  JUCE_WEB_BROWSER=1
  JUCE_USE_CURL=0
  JUCE_VST3_CAN_REPLACE_VST2=0
  JUCE_VST3_EMULATE_MIDI_CC_WITH_PARAMETERS=0
  JUCE_USE_WIN_WEBVIEW2_WITH_STATIC_LINKING=1
  JUCE_DISPLAY_SPLASH_SCREEN=0
  # createPluginFilter la scriviamo noi (src/Plugin.cpp)
  RNBO_JUCE_NO_CREATE_PLUGIN_FILTER=1
  # Un parametro che il patcher si cambia DA SOLO non viene annunciato alla
  # DAW come gesto dell'utente. Il patcher lo fa di continuo (le testine
  # seguono i paradigmi): annunciarlo riempirebbe la cronologia di undo.
  RNBO_JUCE_PARAM_DEFAULT_NOTIFY=0)

if(COMPASSO_UI_DEV)
  target_compile_definitions(CompassoPlugin PRIVATE COMPASSO_UI_DEV=1)
endif()
if(RNBO_BINARY_DATA_FILE)
  get_filename_component(_bin_name "${RNBO_BINARY_DATA_FILE}" NAME_WE)
  target_compile_definitions(CompassoPlugin PRIVATE RNBO_BINARY_DATA_STORAGE_NAME=${_bin_name})
endif()
if(MSVC)
  # il sorgente generato da RNBO e' un file solo da decine di migliaia di righe
  target_compile_options(CompassoPlugin PRIVATE /bigobj)
endif()

target_link_libraries(CompassoPlugin
  PRIVATE
    GloboUIData
    CompassoPresetData
    juce::juce_audio_utils
    juce::juce_gui_extra
  PUBLIC
    juce::juce_recommended_config_flags)
