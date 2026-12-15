#include "GloboProcessor.h"

// L'unico punto d'ingresso che la DAW conosce: "dammi un'istanza del plugin".
juce::AudioProcessor* JUCE_CALLTYPE createPluginFilter()
{
    return GloboProcessor::create();
}
