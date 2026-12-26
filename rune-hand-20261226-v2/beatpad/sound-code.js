/* global window */
/* eslint-disable @typescript-eslint/no-unused-vars -- BeepBox's own generated code, kept as BeepBox writes it */
// Made by the maker of this app from BeepBox 3 (MIT, John Nesky): the sound code BeepBox builds as text while it runs, written out
// ahead of time so the page rule (no eval) can stay as it is. Covers the sounds named in beatpad.json; a new sound needs this file made again.
;(() => {
  const made = new Map()
  const add = (body, fn) => made.set(body, fn)
  add("return (synth, bufferIndex, runLength, tone, instrument) => {\n\t\tconst data = synth.tempMonoInstrumentSampleBuffer;\n\t\tconst sineWave = Config.sineWave;\n\t\t\n\t\t// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.\n\t\tlet operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;\n\t\tlet operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;\n\t\tlet operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;\n\t\tlet operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;\n\t\tlet operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;\n\t\tlet operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;\n\t\tlet operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;\n\t\tlet operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;\n\t\tlet operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];\n\t\tlet operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];\n\t\tlet operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];\n\t\tlet operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];\n\t\tlet operator0OutputMult  = +tone.operatorExpressions[0];\n\t\tlet operator1OutputMult  = +tone.operatorExpressions[1];\n\t\tlet operator2OutputMult  = +tone.operatorExpressions[2];\n\t\tlet operator3OutputMult  = +tone.operatorExpressions[3];\n\t\tconst operator0OutputDelta = +tone.operatorExpressionDeltas[0];\n\t\tconst operator1OutputDelta = +tone.operatorExpressionDeltas[1];\n\t\tconst operator2OutputDelta = +tone.operatorExpressionDeltas[2];\n\t\tconst operator3OutputDelta = +tone.operatorExpressionDeltas[3];\n\t\tlet operator0Output      = +tone.feedbackOutputs[0];\n\t\tlet operator1Output      = +tone.feedbackOutputs[1];\n\t\tlet operator2Output      = +tone.feedbackOutputs[2];\n\t\tlet operator3Output      = +tone.feedbackOutputs[3];\n\t\tlet feedbackMult         = +tone.feedbackMult;\n\t\tconst feedbackDelta      = +tone.feedbackDelta;\n\t\tlet expression = +tone.expression;\n\t\tconst expressionDelta = +tone.expressionDelta;\n\t\t\n\t\tconst filters = tone.noteFilters;\n\t\tconst filterCount = tone.noteFilterCount|0;\n\t\tlet initialFilterInput1 = +tone.initialNoteFilterInput1;\n\t\tlet initialFilterInput2 = +tone.initialNoteFilterInput2;\n\t\tconst applyFilters = Synth.applyFilters;\n\t\t\n\t\tconst stopIndex = bufferIndex + runLength;\n\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\n\t\t\tconst operator3PhaseMix = operator3Phase + feedbackMult * (operator3Output);\n\t\t\tconst operator3PhaseInt = operator3PhaseMix|0;\n\t\t\tconst operator3Index    = operator3PhaseInt & 255;\n\t\t\tconst operator3Sample   = sineWave[operator3Index];\n\t\t\toperator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);\n\t\t\tconst operator3Scaled   = operator3OutputMult * operator3Output;\n\t\n\n\t\t\tconst operator2PhaseMix = operator2Phase;\n\t\t\tconst operator2PhaseInt = operator2PhaseMix|0;\n\t\t\tconst operator2Index    = operator2PhaseInt & 255;\n\t\t\tconst operator2Sample   = sineWave[operator2Index];\n\t\t\toperator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);\n\t\t\tconst operator2Scaled   = operator2OutputMult * operator2Output;\n\t\n\n\t\t\tconst operator1PhaseMix = operator1Phase;\n\t\t\tconst operator1PhaseInt = operator1PhaseMix|0;\n\t\t\tconst operator1Index    = operator1PhaseInt & 255;\n\t\t\tconst operator1Sample   = sineWave[operator1Index];\n\t\t\toperator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);\n\t\t\tconst operator1Scaled   = operator1OutputMult * operator1Output;\n\t\n\n\t\t\tconst operator0PhaseMix = operator0Phase + operator1Scaled + operator2Scaled + operator3Scaled;\n\t\t\tconst operator0PhaseInt = operator0PhaseMix|0;\n\t\t\tconst operator0Index    = operator0PhaseInt & 255;\n\t\t\tconst operator0Sample   = sineWave[operator0Index];\n\t\t\toperator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);\n\t\t\tconst operator0Scaled   = operator0OutputMult * operator0Output;\n\t\n\t\t\tconst fmOutput = (operator0Scaled); // CARRIER OUTPUTS\n\t\t\t\n\t\t\tconst inputSample = fmOutput;\n\t\t\tconst sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\n\t\t\tfeedbackMult += feedbackDelta;\n\t\t\toperator0OutputMult += operator0OutputDelta;\n\t\t\toperator1OutputMult += operator1OutputDelta;\n\t\t\toperator2OutputMult += operator2OutputDelta;\n\t\t\toperator3OutputMult += operator3OutputDelta;\n\t\t\toperator0Phase += operator0PhaseDelta;\n\t\t\toperator1Phase += operator1PhaseDelta;\n\t\t\toperator2Phase += operator2PhaseDelta;\n\t\t\toperator3Phase += operator3PhaseDelta;\n\t\t\toperator0PhaseDelta *= operator0PhaseDeltaScale;\n\t\t\toperator1PhaseDelta *= operator1PhaseDeltaScale;\n\t\t\toperator2PhaseDelta *= operator2PhaseDeltaScale;\n\t\t\toperator3PhaseDelta *= operator3PhaseDeltaScale;\n\t\t\t\n\t\t\tconst output = sample * expression;\n\t\t\texpression += expressionDelta;\n\t\t\t\n\t\t\tdata[sampleIndex] += output;\n\t\t}\n\t\t\n\t\ttone.phases[0] = operator0Phase / 256;\n\t\ttone.phases[1] = operator1Phase / 256;\n\t\ttone.phases[2] = operator2Phase / 256;\n\t\ttone.phases[3] = operator3Phase / 256;\n\t\ttone.phaseDeltas[0] = operator0PhaseDelta / 256;\n\t\ttone.phaseDeltas[1] = operator1PhaseDelta / 256;\n\t\ttone.phaseDeltas[2] = operator2PhaseDelta / 256;\n\t\ttone.phaseDeltas[3] = operator3PhaseDelta / 256;\n\t\ttone.operatorExpressions[0] = operator0OutputMult;\n\t\ttone.operatorExpressions[1] = operator1OutputMult;\n\t\ttone.operatorExpressions[2] = operator2OutputMult;\n\t\ttone.operatorExpressions[3] = operator3OutputMult;\n\t\ttone.feedbackOutputs[0] = operator0Output;\n\t\ttone.feedbackOutputs[1] = operator1Output;\n\t\ttone.feedbackOutputs[2] = operator2Output;\n\t\ttone.feedbackOutputs[3] = operator3Output;\n\t\ttone.feedbackMult = feedbackMult;\n\t\ttone.expression = expression;\n\t\t\n\t\tsynth.sanitizeFilters(filters);\n\t\ttone.initialNoteFilterInput1 = initialFilterInput1;\n\t\ttone.initialNoteFilterInput2 = initialFilterInput2;\n\t}", function (Config, Synth) {
return (synth, bufferIndex, runLength, tone, instrument) => {
		const data = synth.tempMonoInstrumentSampleBuffer;
		const sineWave = Config.sineWave;
		
		// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.
		let operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;
		let operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;
		let operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;
		let operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;
		let operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;
		let operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;
		let operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;
		let operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;
		let operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];
		let operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];
		let operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];
		let operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];
		let operator0OutputMult  = +tone.operatorExpressions[0];
		let operator1OutputMult  = +tone.operatorExpressions[1];
		let operator2OutputMult  = +tone.operatorExpressions[2];
		let operator3OutputMult  = +tone.operatorExpressions[3];
		const operator0OutputDelta = +tone.operatorExpressionDeltas[0];
		const operator1OutputDelta = +tone.operatorExpressionDeltas[1];
		const operator2OutputDelta = +tone.operatorExpressionDeltas[2];
		const operator3OutputDelta = +tone.operatorExpressionDeltas[3];
		let operator0Output      = +tone.feedbackOutputs[0];
		let operator1Output      = +tone.feedbackOutputs[1];
		let operator2Output      = +tone.feedbackOutputs[2];
		let operator3Output      = +tone.feedbackOutputs[3];
		let feedbackMult         = +tone.feedbackMult;
		const feedbackDelta      = +tone.feedbackDelta;
		let expression = +tone.expression;
		const expressionDelta = +tone.expressionDelta;
		
		const filters = tone.noteFilters;
		const filterCount = tone.noteFilterCount|0;
		let initialFilterInput1 = +tone.initialNoteFilterInput1;
		let initialFilterInput2 = +tone.initialNoteFilterInput2;
		const applyFilters = Synth.applyFilters;
		
		const stopIndex = bufferIndex + runLength;
		for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {

			const operator3PhaseMix = operator3Phase + feedbackMult * (operator3Output);
			const operator3PhaseInt = operator3PhaseMix|0;
			const operator3Index    = operator3PhaseInt & 255;
			const operator3Sample   = sineWave[operator3Index];
			operator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);
			const operator3Scaled   = operator3OutputMult * operator3Output;
	

			const operator2PhaseMix = operator2Phase;
			const operator2PhaseInt = operator2PhaseMix|0;
			const operator2Index    = operator2PhaseInt & 255;
			const operator2Sample   = sineWave[operator2Index];
			operator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);
			const operator2Scaled   = operator2OutputMult * operator2Output;
	

			const operator1PhaseMix = operator1Phase;
			const operator1PhaseInt = operator1PhaseMix|0;
			const operator1Index    = operator1PhaseInt & 255;
			const operator1Sample   = sineWave[operator1Index];
			operator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);
			const operator1Scaled   = operator1OutputMult * operator1Output;
	

			const operator0PhaseMix = operator0Phase + operator1Scaled + operator2Scaled + operator3Scaled;
			const operator0PhaseInt = operator0PhaseMix|0;
			const operator0Index    = operator0PhaseInt & 255;
			const operator0Sample   = sineWave[operator0Index];
			operator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);
			const operator0Scaled   = operator0OutputMult * operator0Output;
	
			const fmOutput = (operator0Scaled); // CARRIER OUTPUTS
			
			const inputSample = fmOutput;
			const sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
			initialFilterInput2 = initialFilterInput1;
			initialFilterInput1 = inputSample;
			
			feedbackMult += feedbackDelta;
			operator0OutputMult += operator0OutputDelta;
			operator1OutputMult += operator1OutputDelta;
			operator2OutputMult += operator2OutputDelta;
			operator3OutputMult += operator3OutputDelta;
			operator0Phase += operator0PhaseDelta;
			operator1Phase += operator1PhaseDelta;
			operator2Phase += operator2PhaseDelta;
			operator3Phase += operator3PhaseDelta;
			operator0PhaseDelta *= operator0PhaseDeltaScale;
			operator1PhaseDelta *= operator1PhaseDeltaScale;
			operator2PhaseDelta *= operator2PhaseDeltaScale;
			operator3PhaseDelta *= operator3PhaseDeltaScale;
			
			const output = sample * expression;
			expression += expressionDelta;
			
			data[sampleIndex] += output;
		}
		
		tone.phases[0] = operator0Phase / 256;
		tone.phases[1] = operator1Phase / 256;
		tone.phases[2] = operator2Phase / 256;
		tone.phases[3] = operator3Phase / 256;
		tone.phaseDeltas[0] = operator0PhaseDelta / 256;
		tone.phaseDeltas[1] = operator1PhaseDelta / 256;
		tone.phaseDeltas[2] = operator2PhaseDelta / 256;
		tone.phaseDeltas[3] = operator3PhaseDelta / 256;
		tone.operatorExpressions[0] = operator0OutputMult;
		tone.operatorExpressions[1] = operator1OutputMult;
		tone.operatorExpressions[2] = operator2OutputMult;
		tone.operatorExpressions[3] = operator3OutputMult;
		tone.feedbackOutputs[0] = operator0Output;
		tone.feedbackOutputs[1] = operator1Output;
		tone.feedbackOutputs[2] = operator2Output;
		tone.feedbackOutputs[3] = operator3Output;
		tone.feedbackMult = feedbackMult;
		tone.expression = expression;
		
		synth.sanitizeFilters(filters);
		tone.initialNoteFilterInput1 = initialFilterInput1;
		tone.initialNoteFilterInput2 = initialFilterInput2;
	}
  })
  add("return (synth, bufferIndex, runLength, tone, instrument) => {\n\t\tconst data = synth.tempMonoInstrumentSampleBuffer;\n\t\tconst sineWave = Config.sineWave;\n\t\t\n\t\t// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.\n\t\tlet operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;\n\t\tlet operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;\n\t\tlet operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;\n\t\tlet operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;\n\t\tlet operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;\n\t\tlet operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;\n\t\tlet operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;\n\t\tlet operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;\n\t\tlet operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];\n\t\tlet operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];\n\t\tlet operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];\n\t\tlet operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];\n\t\tlet operator0OutputMult  = +tone.operatorExpressions[0];\n\t\tlet operator1OutputMult  = +tone.operatorExpressions[1];\n\t\tlet operator2OutputMult  = +tone.operatorExpressions[2];\n\t\tlet operator3OutputMult  = +tone.operatorExpressions[3];\n\t\tconst operator0OutputDelta = +tone.operatorExpressionDeltas[0];\n\t\tconst operator1OutputDelta = +tone.operatorExpressionDeltas[1];\n\t\tconst operator2OutputDelta = +tone.operatorExpressionDeltas[2];\n\t\tconst operator3OutputDelta = +tone.operatorExpressionDeltas[3];\n\t\tlet operator0Output      = +tone.feedbackOutputs[0];\n\t\tlet operator1Output      = +tone.feedbackOutputs[1];\n\t\tlet operator2Output      = +tone.feedbackOutputs[2];\n\t\tlet operator3Output      = +tone.feedbackOutputs[3];\n\t\tlet feedbackMult         = +tone.feedbackMult;\n\t\tconst feedbackDelta      = +tone.feedbackDelta;\n\t\tlet expression = +tone.expression;\n\t\tconst expressionDelta = +tone.expressionDelta;\n\t\t\n\t\tconst filters = tone.noteFilters;\n\t\tconst filterCount = tone.noteFilterCount|0;\n\t\tlet initialFilterInput1 = +tone.initialNoteFilterInput1;\n\t\tlet initialFilterInput2 = +tone.initialNoteFilterInput2;\n\t\tconst applyFilters = Synth.applyFilters;\n\t\t\n\t\tconst stopIndex = bufferIndex + runLength;\n\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\n\t\t\tconst operator3PhaseMix = operator3Phase;\n\t\t\tconst operator3PhaseInt = operator3PhaseMix|0;\n\t\t\tconst operator3Index    = operator3PhaseInt & 255;\n\t\t\tconst operator3Sample   = sineWave[operator3Index];\n\t\t\toperator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);\n\t\t\tconst operator3Scaled   = operator3OutputMult * operator3Output;\n\t\n\n\t\t\tconst operator2PhaseMix = operator2Phase + feedbackMult * (operator2Output);\n\t\t\tconst operator2PhaseInt = operator2PhaseMix|0;\n\t\t\tconst operator2Index    = operator2PhaseInt & 255;\n\t\t\tconst operator2Sample   = sineWave[operator2Index];\n\t\t\toperator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);\n\t\t\tconst operator2Scaled   = operator2OutputMult * operator2Output;\n\t\n\n\t\t\tconst operator1PhaseMix = operator1Phase + operator3Scaled;\n\t\t\tconst operator1PhaseInt = operator1PhaseMix|0;\n\t\t\tconst operator1Index    = operator1PhaseInt & 255;\n\t\t\tconst operator1Sample   = sineWave[operator1Index];\n\t\t\toperator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);\n\t\t\tconst operator1Scaled   = operator1OutputMult * operator1Output;\n\t\n\n\t\t\tconst operator0PhaseMix = operator0Phase + operator2Scaled;\n\t\t\tconst operator0PhaseInt = operator0PhaseMix|0;\n\t\t\tconst operator0Index    = operator0PhaseInt & 255;\n\t\t\tconst operator0Sample   = sineWave[operator0Index];\n\t\t\toperator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);\n\t\t\tconst operator0Scaled   = operator0OutputMult * operator0Output;\n\t\n\t\t\tconst fmOutput = (operator0Scaled + operator1Scaled); // CARRIER OUTPUTS\n\t\t\t\n\t\t\tconst inputSample = fmOutput;\n\t\t\tconst sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\n\t\t\tfeedbackMult += feedbackDelta;\n\t\t\toperator0OutputMult += operator0OutputDelta;\n\t\t\toperator1OutputMult += operator1OutputDelta;\n\t\t\toperator2OutputMult += operator2OutputDelta;\n\t\t\toperator3OutputMult += operator3OutputDelta;\n\t\t\toperator0Phase += operator0PhaseDelta;\n\t\t\toperator1Phase += operator1PhaseDelta;\n\t\t\toperator2Phase += operator2PhaseDelta;\n\t\t\toperator3Phase += operator3PhaseDelta;\n\t\t\toperator0PhaseDelta *= operator0PhaseDeltaScale;\n\t\t\toperator1PhaseDelta *= operator1PhaseDeltaScale;\n\t\t\toperator2PhaseDelta *= operator2PhaseDeltaScale;\n\t\t\toperator3PhaseDelta *= operator3PhaseDeltaScale;\n\t\t\t\n\t\t\tconst output = sample * expression;\n\t\t\texpression += expressionDelta;\n\t\t\t\n\t\t\tdata[sampleIndex] += output;\n\t\t}\n\t\t\n\t\ttone.phases[0] = operator0Phase / 256;\n\t\ttone.phases[1] = operator1Phase / 256;\n\t\ttone.phases[2] = operator2Phase / 256;\n\t\ttone.phases[3] = operator3Phase / 256;\n\t\ttone.phaseDeltas[0] = operator0PhaseDelta / 256;\n\t\ttone.phaseDeltas[1] = operator1PhaseDelta / 256;\n\t\ttone.phaseDeltas[2] = operator2PhaseDelta / 256;\n\t\ttone.phaseDeltas[3] = operator3PhaseDelta / 256;\n\t\ttone.operatorExpressions[0] = operator0OutputMult;\n\t\ttone.operatorExpressions[1] = operator1OutputMult;\n\t\ttone.operatorExpressions[2] = operator2OutputMult;\n\t\ttone.operatorExpressions[3] = operator3OutputMult;\n\t\ttone.feedbackOutputs[0] = operator0Output;\n\t\ttone.feedbackOutputs[1] = operator1Output;\n\t\ttone.feedbackOutputs[2] = operator2Output;\n\t\ttone.feedbackOutputs[3] = operator3Output;\n\t\ttone.feedbackMult = feedbackMult;\n\t\ttone.expression = expression;\n\t\t\n\t\tsynth.sanitizeFilters(filters);\n\t\ttone.initialNoteFilterInput1 = initialFilterInput1;\n\t\ttone.initialNoteFilterInput2 = initialFilterInput2;\n\t}", function (Config, Synth) {
return (synth, bufferIndex, runLength, tone, instrument) => {
		const data = synth.tempMonoInstrumentSampleBuffer;
		const sineWave = Config.sineWave;
		
		// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.
		let operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;
		let operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;
		let operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;
		let operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;
		let operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;
		let operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;
		let operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;
		let operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;
		let operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];
		let operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];
		let operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];
		let operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];
		let operator0OutputMult  = +tone.operatorExpressions[0];
		let operator1OutputMult  = +tone.operatorExpressions[1];
		let operator2OutputMult  = +tone.operatorExpressions[2];
		let operator3OutputMult  = +tone.operatorExpressions[3];
		const operator0OutputDelta = +tone.operatorExpressionDeltas[0];
		const operator1OutputDelta = +tone.operatorExpressionDeltas[1];
		const operator2OutputDelta = +tone.operatorExpressionDeltas[2];
		const operator3OutputDelta = +tone.operatorExpressionDeltas[3];
		let operator0Output      = +tone.feedbackOutputs[0];
		let operator1Output      = +tone.feedbackOutputs[1];
		let operator2Output      = +tone.feedbackOutputs[2];
		let operator3Output      = +tone.feedbackOutputs[3];
		let feedbackMult         = +tone.feedbackMult;
		const feedbackDelta      = +tone.feedbackDelta;
		let expression = +tone.expression;
		const expressionDelta = +tone.expressionDelta;
		
		const filters = tone.noteFilters;
		const filterCount = tone.noteFilterCount|0;
		let initialFilterInput1 = +tone.initialNoteFilterInput1;
		let initialFilterInput2 = +tone.initialNoteFilterInput2;
		const applyFilters = Synth.applyFilters;
		
		const stopIndex = bufferIndex + runLength;
		for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {

			const operator3PhaseMix = operator3Phase;
			const operator3PhaseInt = operator3PhaseMix|0;
			const operator3Index    = operator3PhaseInt & 255;
			const operator3Sample   = sineWave[operator3Index];
			operator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);
			const operator3Scaled   = operator3OutputMult * operator3Output;
	

			const operator2PhaseMix = operator2Phase + feedbackMult * (operator2Output);
			const operator2PhaseInt = operator2PhaseMix|0;
			const operator2Index    = operator2PhaseInt & 255;
			const operator2Sample   = sineWave[operator2Index];
			operator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);
			const operator2Scaled   = operator2OutputMult * operator2Output;
	

			const operator1PhaseMix = operator1Phase + operator3Scaled;
			const operator1PhaseInt = operator1PhaseMix|0;
			const operator1Index    = operator1PhaseInt & 255;
			const operator1Sample   = sineWave[operator1Index];
			operator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);
			const operator1Scaled   = operator1OutputMult * operator1Output;
	

			const operator0PhaseMix = operator0Phase + operator2Scaled;
			const operator0PhaseInt = operator0PhaseMix|0;
			const operator0Index    = operator0PhaseInt & 255;
			const operator0Sample   = sineWave[operator0Index];
			operator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);
			const operator0Scaled   = operator0OutputMult * operator0Output;
	
			const fmOutput = (operator0Scaled + operator1Scaled); // CARRIER OUTPUTS
			
			const inputSample = fmOutput;
			const sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
			initialFilterInput2 = initialFilterInput1;
			initialFilterInput1 = inputSample;
			
			feedbackMult += feedbackDelta;
			operator0OutputMult += operator0OutputDelta;
			operator1OutputMult += operator1OutputDelta;
			operator2OutputMult += operator2OutputDelta;
			operator3OutputMult += operator3OutputDelta;
			operator0Phase += operator0PhaseDelta;
			operator1Phase += operator1PhaseDelta;
			operator2Phase += operator2PhaseDelta;
			operator3Phase += operator3PhaseDelta;
			operator0PhaseDelta *= operator0PhaseDeltaScale;
			operator1PhaseDelta *= operator1PhaseDeltaScale;
			operator2PhaseDelta *= operator2PhaseDeltaScale;
			operator3PhaseDelta *= operator3PhaseDeltaScale;
			
			const output = sample * expression;
			expression += expressionDelta;
			
			data[sampleIndex] += output;
		}
		
		tone.phases[0] = operator0Phase / 256;
		tone.phases[1] = operator1Phase / 256;
		tone.phases[2] = operator2Phase / 256;
		tone.phases[3] = operator3Phase / 256;
		tone.phaseDeltas[0] = operator0PhaseDelta / 256;
		tone.phaseDeltas[1] = operator1PhaseDelta / 256;
		tone.phaseDeltas[2] = operator2PhaseDelta / 256;
		tone.phaseDeltas[3] = operator3PhaseDelta / 256;
		tone.operatorExpressions[0] = operator0OutputMult;
		tone.operatorExpressions[1] = operator1OutputMult;
		tone.operatorExpressions[2] = operator2OutputMult;
		tone.operatorExpressions[3] = operator3OutputMult;
		tone.feedbackOutputs[0] = operator0Output;
		tone.feedbackOutputs[1] = operator1Output;
		tone.feedbackOutputs[2] = operator2Output;
		tone.feedbackOutputs[3] = operator3Output;
		tone.feedbackMult = feedbackMult;
		tone.expression = expression;
		
		synth.sanitizeFilters(filters);
		tone.initialNoteFilterInput1 = initialFilterInput1;
		tone.initialNoteFilterInput2 = initialFilterInput2;
	}
  })
  add("return (synth, bufferIndex, runLength, tone, instrument) => {\n\t\tconst data = synth.tempMonoInstrumentSampleBuffer;\n\t\tconst sineWave = Config.sineWave;\n\t\t\n\t\t// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.\n\t\tlet operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;\n\t\tlet operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;\n\t\tlet operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;\n\t\tlet operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;\n\t\tlet operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;\n\t\tlet operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;\n\t\tlet operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;\n\t\tlet operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;\n\t\tlet operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];\n\t\tlet operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];\n\t\tlet operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];\n\t\tlet operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];\n\t\tlet operator0OutputMult  = +tone.operatorExpressions[0];\n\t\tlet operator1OutputMult  = +tone.operatorExpressions[1];\n\t\tlet operator2OutputMult  = +tone.operatorExpressions[2];\n\t\tlet operator3OutputMult  = +tone.operatorExpressions[3];\n\t\tconst operator0OutputDelta = +tone.operatorExpressionDeltas[0];\n\t\tconst operator1OutputDelta = +tone.operatorExpressionDeltas[1];\n\t\tconst operator2OutputDelta = +tone.operatorExpressionDeltas[2];\n\t\tconst operator3OutputDelta = +tone.operatorExpressionDeltas[3];\n\t\tlet operator0Output      = +tone.feedbackOutputs[0];\n\t\tlet operator1Output      = +tone.feedbackOutputs[1];\n\t\tlet operator2Output      = +tone.feedbackOutputs[2];\n\t\tlet operator3Output      = +tone.feedbackOutputs[3];\n\t\tlet feedbackMult         = +tone.feedbackMult;\n\t\tconst feedbackDelta      = +tone.feedbackDelta;\n\t\tlet expression = +tone.expression;\n\t\tconst expressionDelta = +tone.expressionDelta;\n\t\t\n\t\tconst filters = tone.noteFilters;\n\t\tconst filterCount = tone.noteFilterCount|0;\n\t\tlet initialFilterInput1 = +tone.initialNoteFilterInput1;\n\t\tlet initialFilterInput2 = +tone.initialNoteFilterInput2;\n\t\tconst applyFilters = Synth.applyFilters;\n\t\t\n\t\tconst stopIndex = bufferIndex + runLength;\n\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\n\t\t\tconst operator3PhaseMix = operator3Phase;\n\t\t\tconst operator3PhaseInt = operator3PhaseMix|0;\n\t\t\tconst operator3Index    = operator3PhaseInt & 255;\n\t\t\tconst operator3Sample   = sineWave[operator3Index];\n\t\t\toperator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);\n\t\t\tconst operator3Scaled   = operator3OutputMult * operator3Output;\n\t\n\n\t\t\tconst operator2PhaseMix = operator2Phase + operator3Scaled + feedbackMult * (operator2Output);\n\t\t\tconst operator2PhaseInt = operator2PhaseMix|0;\n\t\t\tconst operator2Index    = operator2PhaseInt & 255;\n\t\t\tconst operator2Sample   = sineWave[operator2Index];\n\t\t\toperator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);\n\t\t\tconst operator2Scaled   = operator2OutputMult * operator2Output;\n\t\n\n\t\t\tconst operator1PhaseMix = operator1Phase + operator3Scaled + feedbackMult * (operator1Output);\n\t\t\tconst operator1PhaseInt = operator1PhaseMix|0;\n\t\t\tconst operator1Index    = operator1PhaseInt & 255;\n\t\t\tconst operator1Sample   = sineWave[operator1Index];\n\t\t\toperator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);\n\t\t\tconst operator1Scaled   = operator1OutputMult * operator1Output;\n\t\n\n\t\t\tconst operator0PhaseMix = operator0Phase + operator3Scaled + feedbackMult * (operator0Output);\n\t\t\tconst operator0PhaseInt = operator0PhaseMix|0;\n\t\t\tconst operator0Index    = operator0PhaseInt & 255;\n\t\t\tconst operator0Sample   = sineWave[operator0Index];\n\t\t\toperator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);\n\t\t\tconst operator0Scaled   = operator0OutputMult * operator0Output;\n\t\n\t\t\tconst fmOutput = (operator0Scaled + operator1Scaled + operator2Scaled); // CARRIER OUTPUTS\n\t\t\t\n\t\t\tconst inputSample = fmOutput;\n\t\t\tconst sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\n\t\t\tfeedbackMult += feedbackDelta;\n\t\t\toperator0OutputMult += operator0OutputDelta;\n\t\t\toperator1OutputMult += operator1OutputDelta;\n\t\t\toperator2OutputMult += operator2OutputDelta;\n\t\t\toperator3OutputMult += operator3OutputDelta;\n\t\t\toperator0Phase += operator0PhaseDelta;\n\t\t\toperator1Phase += operator1PhaseDelta;\n\t\t\toperator2Phase += operator2PhaseDelta;\n\t\t\toperator3Phase += operator3PhaseDelta;\n\t\t\toperator0PhaseDelta *= operator0PhaseDeltaScale;\n\t\t\toperator1PhaseDelta *= operator1PhaseDeltaScale;\n\t\t\toperator2PhaseDelta *= operator2PhaseDeltaScale;\n\t\t\toperator3PhaseDelta *= operator3PhaseDeltaScale;\n\t\t\t\n\t\t\tconst output = sample * expression;\n\t\t\texpression += expressionDelta;\n\t\t\t\n\t\t\tdata[sampleIndex] += output;\n\t\t}\n\t\t\n\t\ttone.phases[0] = operator0Phase / 256;\n\t\ttone.phases[1] = operator1Phase / 256;\n\t\ttone.phases[2] = operator2Phase / 256;\n\t\ttone.phases[3] = operator3Phase / 256;\n\t\ttone.phaseDeltas[0] = operator0PhaseDelta / 256;\n\t\ttone.phaseDeltas[1] = operator1PhaseDelta / 256;\n\t\ttone.phaseDeltas[2] = operator2PhaseDelta / 256;\n\t\ttone.phaseDeltas[3] = operator3PhaseDelta / 256;\n\t\ttone.operatorExpressions[0] = operator0OutputMult;\n\t\ttone.operatorExpressions[1] = operator1OutputMult;\n\t\ttone.operatorExpressions[2] = operator2OutputMult;\n\t\ttone.operatorExpressions[3] = operator3OutputMult;\n\t\ttone.feedbackOutputs[0] = operator0Output;\n\t\ttone.feedbackOutputs[1] = operator1Output;\n\t\ttone.feedbackOutputs[2] = operator2Output;\n\t\ttone.feedbackOutputs[3] = operator3Output;\n\t\ttone.feedbackMult = feedbackMult;\n\t\ttone.expression = expression;\n\t\t\n\t\tsynth.sanitizeFilters(filters);\n\t\ttone.initialNoteFilterInput1 = initialFilterInput1;\n\t\ttone.initialNoteFilterInput2 = initialFilterInput2;\n\t}", function (Config, Synth) {
return (synth, bufferIndex, runLength, tone, instrument) => {
		const data = synth.tempMonoInstrumentSampleBuffer;
		const sineWave = Config.sineWave;
		
		// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.
		let operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;
		let operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;
		let operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;
		let operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;
		let operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;
		let operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;
		let operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;
		let operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;
		let operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];
		let operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];
		let operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];
		let operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];
		let operator0OutputMult  = +tone.operatorExpressions[0];
		let operator1OutputMult  = +tone.operatorExpressions[1];
		let operator2OutputMult  = +tone.operatorExpressions[2];
		let operator3OutputMult  = +tone.operatorExpressions[3];
		const operator0OutputDelta = +tone.operatorExpressionDeltas[0];
		const operator1OutputDelta = +tone.operatorExpressionDeltas[1];
		const operator2OutputDelta = +tone.operatorExpressionDeltas[2];
		const operator3OutputDelta = +tone.operatorExpressionDeltas[3];
		let operator0Output      = +tone.feedbackOutputs[0];
		let operator1Output      = +tone.feedbackOutputs[1];
		let operator2Output      = +tone.feedbackOutputs[2];
		let operator3Output      = +tone.feedbackOutputs[3];
		let feedbackMult         = +tone.feedbackMult;
		const feedbackDelta      = +tone.feedbackDelta;
		let expression = +tone.expression;
		const expressionDelta = +tone.expressionDelta;
		
		const filters = tone.noteFilters;
		const filterCount = tone.noteFilterCount|0;
		let initialFilterInput1 = +tone.initialNoteFilterInput1;
		let initialFilterInput2 = +tone.initialNoteFilterInput2;
		const applyFilters = Synth.applyFilters;
		
		const stopIndex = bufferIndex + runLength;
		for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {

			const operator3PhaseMix = operator3Phase;
			const operator3PhaseInt = operator3PhaseMix|0;
			const operator3Index    = operator3PhaseInt & 255;
			const operator3Sample   = sineWave[operator3Index];
			operator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);
			const operator3Scaled   = operator3OutputMult * operator3Output;
	

			const operator2PhaseMix = operator2Phase + operator3Scaled + feedbackMult * (operator2Output);
			const operator2PhaseInt = operator2PhaseMix|0;
			const operator2Index    = operator2PhaseInt & 255;
			const operator2Sample   = sineWave[operator2Index];
			operator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);
			const operator2Scaled   = operator2OutputMult * operator2Output;
	

			const operator1PhaseMix = operator1Phase + operator3Scaled + feedbackMult * (operator1Output);
			const operator1PhaseInt = operator1PhaseMix|0;
			const operator1Index    = operator1PhaseInt & 255;
			const operator1Sample   = sineWave[operator1Index];
			operator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);
			const operator1Scaled   = operator1OutputMult * operator1Output;
	

			const operator0PhaseMix = operator0Phase + operator3Scaled + feedbackMult * (operator0Output);
			const operator0PhaseInt = operator0PhaseMix|0;
			const operator0Index    = operator0PhaseInt & 255;
			const operator0Sample   = sineWave[operator0Index];
			operator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);
			const operator0Scaled   = operator0OutputMult * operator0Output;
	
			const fmOutput = (operator0Scaled + operator1Scaled + operator2Scaled); // CARRIER OUTPUTS
			
			const inputSample = fmOutput;
			const sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
			initialFilterInput2 = initialFilterInput1;
			initialFilterInput1 = inputSample;
			
			feedbackMult += feedbackDelta;
			operator0OutputMult += operator0OutputDelta;
			operator1OutputMult += operator1OutputDelta;
			operator2OutputMult += operator2OutputDelta;
			operator3OutputMult += operator3OutputDelta;
			operator0Phase += operator0PhaseDelta;
			operator1Phase += operator1PhaseDelta;
			operator2Phase += operator2PhaseDelta;
			operator3Phase += operator3PhaseDelta;
			operator0PhaseDelta *= operator0PhaseDeltaScale;
			operator1PhaseDelta *= operator1PhaseDeltaScale;
			operator2PhaseDelta *= operator2PhaseDeltaScale;
			operator3PhaseDelta *= operator3PhaseDeltaScale;
			
			const output = sample * expression;
			expression += expressionDelta;
			
			data[sampleIndex] += output;
		}
		
		tone.phases[0] = operator0Phase / 256;
		tone.phases[1] = operator1Phase / 256;
		tone.phases[2] = operator2Phase / 256;
		tone.phases[3] = operator3Phase / 256;
		tone.phaseDeltas[0] = operator0PhaseDelta / 256;
		tone.phaseDeltas[1] = operator1PhaseDelta / 256;
		tone.phaseDeltas[2] = operator2PhaseDelta / 256;
		tone.phaseDeltas[3] = operator3PhaseDelta / 256;
		tone.operatorExpressions[0] = operator0OutputMult;
		tone.operatorExpressions[1] = operator1OutputMult;
		tone.operatorExpressions[2] = operator2OutputMult;
		tone.operatorExpressions[3] = operator3OutputMult;
		tone.feedbackOutputs[0] = operator0Output;
		tone.feedbackOutputs[1] = operator1Output;
		tone.feedbackOutputs[2] = operator2Output;
		tone.feedbackOutputs[3] = operator3Output;
		tone.feedbackMult = feedbackMult;
		tone.expression = expression;
		
		synth.sanitizeFilters(filters);
		tone.initialNoteFilterInput1 = initialFilterInput1;
		tone.initialNoteFilterInput2 = initialFilterInput2;
	}
  })
  add("return (synth, bufferIndex, runLength, tone, instrument) => {\n\t\tconst data = synth.tempMonoInstrumentSampleBuffer;\n\t\tconst sineWave = Config.sineWave;\n\t\t\n\t\t// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.\n\t\tlet operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;\n\t\tlet operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;\n\t\tlet operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;\n\t\tlet operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;\n\t\tlet operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;\n\t\tlet operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;\n\t\tlet operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;\n\t\tlet operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;\n\t\tlet operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];\n\t\tlet operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];\n\t\tlet operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];\n\t\tlet operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];\n\t\tlet operator0OutputMult  = +tone.operatorExpressions[0];\n\t\tlet operator1OutputMult  = +tone.operatorExpressions[1];\n\t\tlet operator2OutputMult  = +tone.operatorExpressions[2];\n\t\tlet operator3OutputMult  = +tone.operatorExpressions[3];\n\t\tconst operator0OutputDelta = +tone.operatorExpressionDeltas[0];\n\t\tconst operator1OutputDelta = +tone.operatorExpressionDeltas[1];\n\t\tconst operator2OutputDelta = +tone.operatorExpressionDeltas[2];\n\t\tconst operator3OutputDelta = +tone.operatorExpressionDeltas[3];\n\t\tlet operator0Output      = +tone.feedbackOutputs[0];\n\t\tlet operator1Output      = +tone.feedbackOutputs[1];\n\t\tlet operator2Output      = +tone.feedbackOutputs[2];\n\t\tlet operator3Output      = +tone.feedbackOutputs[3];\n\t\tlet feedbackMult         = +tone.feedbackMult;\n\t\tconst feedbackDelta      = +tone.feedbackDelta;\n\t\tlet expression = +tone.expression;\n\t\tconst expressionDelta = +tone.expressionDelta;\n\t\t\n\t\tconst filters = tone.noteFilters;\n\t\tconst filterCount = tone.noteFilterCount|0;\n\t\tlet initialFilterInput1 = +tone.initialNoteFilterInput1;\n\t\tlet initialFilterInput2 = +tone.initialNoteFilterInput2;\n\t\tconst applyFilters = Synth.applyFilters;\n\t\t\n\t\tconst stopIndex = bufferIndex + runLength;\n\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\n\t\t\tconst operator3PhaseMix = operator3Phase;\n\t\t\tconst operator3PhaseInt = operator3PhaseMix|0;\n\t\t\tconst operator3Index    = operator3PhaseInt & 255;\n\t\t\tconst operator3Sample   = sineWave[operator3Index];\n\t\t\toperator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);\n\t\t\tconst operator3Scaled   = operator3OutputMult * operator3Output;\n\t\n\n\t\t\tconst operator2PhaseMix = operator2Phase;\n\t\t\tconst operator2PhaseInt = operator2PhaseMix|0;\n\t\t\tconst operator2Index    = operator2PhaseInt & 255;\n\t\t\tconst operator2Sample   = sineWave[operator2Index];\n\t\t\toperator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);\n\t\t\tconst operator2Scaled   = operator2OutputMult * operator2Output;\n\t\n\n\t\t\tconst operator1PhaseMix = operator1Phase + operator2Scaled + operator3Scaled;\n\t\t\tconst operator1PhaseInt = operator1PhaseMix|0;\n\t\t\tconst operator1Index    = operator1PhaseInt & 255;\n\t\t\tconst operator1Sample   = sineWave[operator1Index];\n\t\t\toperator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);\n\t\t\tconst operator1Scaled   = operator1OutputMult * operator1Output;\n\t\n\n\t\t\tconst operator0PhaseMix = operator0Phase + feedbackMult * (operator0Output);\n\t\t\tconst operator0PhaseInt = operator0PhaseMix|0;\n\t\t\tconst operator0Index    = operator0PhaseInt & 255;\n\t\t\tconst operator0Sample   = sineWave[operator0Index];\n\t\t\toperator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);\n\t\t\tconst operator0Scaled   = operator0OutputMult * operator0Output;\n\t\n\t\t\tconst fmOutput = (operator0Scaled + operator1Scaled); // CARRIER OUTPUTS\n\t\t\t\n\t\t\tconst inputSample = fmOutput;\n\t\t\tconst sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\n\t\t\tfeedbackMult += feedbackDelta;\n\t\t\toperator0OutputMult += operator0OutputDelta;\n\t\t\toperator1OutputMult += operator1OutputDelta;\n\t\t\toperator2OutputMult += operator2OutputDelta;\n\t\t\toperator3OutputMult += operator3OutputDelta;\n\t\t\toperator0Phase += operator0PhaseDelta;\n\t\t\toperator1Phase += operator1PhaseDelta;\n\t\t\toperator2Phase += operator2PhaseDelta;\n\t\t\toperator3Phase += operator3PhaseDelta;\n\t\t\toperator0PhaseDelta *= operator0PhaseDeltaScale;\n\t\t\toperator1PhaseDelta *= operator1PhaseDeltaScale;\n\t\t\toperator2PhaseDelta *= operator2PhaseDeltaScale;\n\t\t\toperator3PhaseDelta *= operator3PhaseDeltaScale;\n\t\t\t\n\t\t\tconst output = sample * expression;\n\t\t\texpression += expressionDelta;\n\t\t\t\n\t\t\tdata[sampleIndex] += output;\n\t\t}\n\t\t\n\t\ttone.phases[0] = operator0Phase / 256;\n\t\ttone.phases[1] = operator1Phase / 256;\n\t\ttone.phases[2] = operator2Phase / 256;\n\t\ttone.phases[3] = operator3Phase / 256;\n\t\ttone.phaseDeltas[0] = operator0PhaseDelta / 256;\n\t\ttone.phaseDeltas[1] = operator1PhaseDelta / 256;\n\t\ttone.phaseDeltas[2] = operator2PhaseDelta / 256;\n\t\ttone.phaseDeltas[3] = operator3PhaseDelta / 256;\n\t\ttone.operatorExpressions[0] = operator0OutputMult;\n\t\ttone.operatorExpressions[1] = operator1OutputMult;\n\t\ttone.operatorExpressions[2] = operator2OutputMult;\n\t\ttone.operatorExpressions[3] = operator3OutputMult;\n\t\ttone.feedbackOutputs[0] = operator0Output;\n\t\ttone.feedbackOutputs[1] = operator1Output;\n\t\ttone.feedbackOutputs[2] = operator2Output;\n\t\ttone.feedbackOutputs[3] = operator3Output;\n\t\ttone.feedbackMult = feedbackMult;\n\t\ttone.expression = expression;\n\t\t\n\t\tsynth.sanitizeFilters(filters);\n\t\ttone.initialNoteFilterInput1 = initialFilterInput1;\n\t\ttone.initialNoteFilterInput2 = initialFilterInput2;\n\t}", function (Config, Synth) {
return (synth, bufferIndex, runLength, tone, instrument) => {
		const data = synth.tempMonoInstrumentSampleBuffer;
		const sineWave = Config.sineWave;
		
		// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.
		let operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;
		let operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;
		let operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;
		let operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;
		let operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;
		let operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;
		let operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;
		let operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;
		let operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];
		let operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];
		let operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];
		let operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];
		let operator0OutputMult  = +tone.operatorExpressions[0];
		let operator1OutputMult  = +tone.operatorExpressions[1];
		let operator2OutputMult  = +tone.operatorExpressions[2];
		let operator3OutputMult  = +tone.operatorExpressions[3];
		const operator0OutputDelta = +tone.operatorExpressionDeltas[0];
		const operator1OutputDelta = +tone.operatorExpressionDeltas[1];
		const operator2OutputDelta = +tone.operatorExpressionDeltas[2];
		const operator3OutputDelta = +tone.operatorExpressionDeltas[3];
		let operator0Output      = +tone.feedbackOutputs[0];
		let operator1Output      = +tone.feedbackOutputs[1];
		let operator2Output      = +tone.feedbackOutputs[2];
		let operator3Output      = +tone.feedbackOutputs[3];
		let feedbackMult         = +tone.feedbackMult;
		const feedbackDelta      = +tone.feedbackDelta;
		let expression = +tone.expression;
		const expressionDelta = +tone.expressionDelta;
		
		const filters = tone.noteFilters;
		const filterCount = tone.noteFilterCount|0;
		let initialFilterInput1 = +tone.initialNoteFilterInput1;
		let initialFilterInput2 = +tone.initialNoteFilterInput2;
		const applyFilters = Synth.applyFilters;
		
		const stopIndex = bufferIndex + runLength;
		for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {

			const operator3PhaseMix = operator3Phase;
			const operator3PhaseInt = operator3PhaseMix|0;
			const operator3Index    = operator3PhaseInt & 255;
			const operator3Sample   = sineWave[operator3Index];
			operator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);
			const operator3Scaled   = operator3OutputMult * operator3Output;
	

			const operator2PhaseMix = operator2Phase;
			const operator2PhaseInt = operator2PhaseMix|0;
			const operator2Index    = operator2PhaseInt & 255;
			const operator2Sample   = sineWave[operator2Index];
			operator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);
			const operator2Scaled   = operator2OutputMult * operator2Output;
	

			const operator1PhaseMix = operator1Phase + operator2Scaled + operator3Scaled;
			const operator1PhaseInt = operator1PhaseMix|0;
			const operator1Index    = operator1PhaseInt & 255;
			const operator1Sample   = sineWave[operator1Index];
			operator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);
			const operator1Scaled   = operator1OutputMult * operator1Output;
	

			const operator0PhaseMix = operator0Phase + feedbackMult * (operator0Output);
			const operator0PhaseInt = operator0PhaseMix|0;
			const operator0Index    = operator0PhaseInt & 255;
			const operator0Sample   = sineWave[operator0Index];
			operator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);
			const operator0Scaled   = operator0OutputMult * operator0Output;
	
			const fmOutput = (operator0Scaled + operator1Scaled); // CARRIER OUTPUTS
			
			const inputSample = fmOutput;
			const sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
			initialFilterInput2 = initialFilterInput1;
			initialFilterInput1 = inputSample;
			
			feedbackMult += feedbackDelta;
			operator0OutputMult += operator0OutputDelta;
			operator1OutputMult += operator1OutputDelta;
			operator2OutputMult += operator2OutputDelta;
			operator3OutputMult += operator3OutputDelta;
			operator0Phase += operator0PhaseDelta;
			operator1Phase += operator1PhaseDelta;
			operator2Phase += operator2PhaseDelta;
			operator3Phase += operator3PhaseDelta;
			operator0PhaseDelta *= operator0PhaseDeltaScale;
			operator1PhaseDelta *= operator1PhaseDeltaScale;
			operator2PhaseDelta *= operator2PhaseDeltaScale;
			operator3PhaseDelta *= operator3PhaseDeltaScale;
			
			const output = sample * expression;
			expression += expressionDelta;
			
			data[sampleIndex] += output;
		}
		
		tone.phases[0] = operator0Phase / 256;
		tone.phases[1] = operator1Phase / 256;
		tone.phases[2] = operator2Phase / 256;
		tone.phases[3] = operator3Phase / 256;
		tone.phaseDeltas[0] = operator0PhaseDelta / 256;
		tone.phaseDeltas[1] = operator1PhaseDelta / 256;
		tone.phaseDeltas[2] = operator2PhaseDelta / 256;
		tone.phaseDeltas[3] = operator3PhaseDelta / 256;
		tone.operatorExpressions[0] = operator0OutputMult;
		tone.operatorExpressions[1] = operator1OutputMult;
		tone.operatorExpressions[2] = operator2OutputMult;
		tone.operatorExpressions[3] = operator3OutputMult;
		tone.feedbackOutputs[0] = operator0Output;
		tone.feedbackOutputs[1] = operator1Output;
		tone.feedbackOutputs[2] = operator2Output;
		tone.feedbackOutputs[3] = operator3Output;
		tone.feedbackMult = feedbackMult;
		tone.expression = expression;
		
		synth.sanitizeFilters(filters);
		tone.initialNoteFilterInput1 = initialFilterInput1;
		tone.initialNoteFilterInput2 = initialFilterInput2;
	}
  })
  add("return (synth, bufferIndex, runLength, tone, instrument) => {\n\t\tconst data = synth.tempMonoInstrumentSampleBuffer;\n\t\tconst sineWave = Config.sineWave;\n\t\t\n\t\t// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.\n\t\tlet operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;\n\t\tlet operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;\n\t\tlet operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;\n\t\tlet operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;\n\t\tlet operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;\n\t\tlet operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;\n\t\tlet operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;\n\t\tlet operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;\n\t\tlet operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];\n\t\tlet operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];\n\t\tlet operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];\n\t\tlet operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];\n\t\tlet operator0OutputMult  = +tone.operatorExpressions[0];\n\t\tlet operator1OutputMult  = +tone.operatorExpressions[1];\n\t\tlet operator2OutputMult  = +tone.operatorExpressions[2];\n\t\tlet operator3OutputMult  = +tone.operatorExpressions[3];\n\t\tconst operator0OutputDelta = +tone.operatorExpressionDeltas[0];\n\t\tconst operator1OutputDelta = +tone.operatorExpressionDeltas[1];\n\t\tconst operator2OutputDelta = +tone.operatorExpressionDeltas[2];\n\t\tconst operator3OutputDelta = +tone.operatorExpressionDeltas[3];\n\t\tlet operator0Output      = +tone.feedbackOutputs[0];\n\t\tlet operator1Output      = +tone.feedbackOutputs[1];\n\t\tlet operator2Output      = +tone.feedbackOutputs[2];\n\t\tlet operator3Output      = +tone.feedbackOutputs[3];\n\t\tlet feedbackMult         = +tone.feedbackMult;\n\t\tconst feedbackDelta      = +tone.feedbackDelta;\n\t\tlet expression = +tone.expression;\n\t\tconst expressionDelta = +tone.expressionDelta;\n\t\t\n\t\tconst filters = tone.noteFilters;\n\t\tconst filterCount = tone.noteFilterCount|0;\n\t\tlet initialFilterInput1 = +tone.initialNoteFilterInput1;\n\t\tlet initialFilterInput2 = +tone.initialNoteFilterInput2;\n\t\tconst applyFilters = Synth.applyFilters;\n\t\t\n\t\tconst stopIndex = bufferIndex + runLength;\n\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\n\t\t\tconst operator3PhaseMix = operator3Phase;\n\t\t\tconst operator3PhaseInt = operator3PhaseMix|0;\n\t\t\tconst operator3Index    = operator3PhaseInt & 255;\n\t\t\tconst operator3Sample   = sineWave[operator3Index];\n\t\t\toperator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);\n\t\t\tconst operator3Scaled   = operator3OutputMult * operator3Output;\n\t\n\n\t\t\tconst operator2PhaseMix = operator2Phase;\n\t\t\tconst operator2PhaseInt = operator2PhaseMix|0;\n\t\t\tconst operator2Index    = operator2PhaseInt & 255;\n\t\t\tconst operator2Sample   = sineWave[operator2Index];\n\t\t\toperator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);\n\t\t\tconst operator2Scaled   = operator2OutputMult * operator2Output;\n\t\n\n\t\t\tconst operator1PhaseMix = operator1Phase;\n\t\t\tconst operator1PhaseInt = operator1PhaseMix|0;\n\t\t\tconst operator1Index    = operator1PhaseInt & 255;\n\t\t\tconst operator1Sample   = sineWave[operator1Index];\n\t\t\toperator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);\n\t\t\tconst operator1Scaled   = operator1OutputMult * operator1Output;\n\t\n\n\t\t\tconst operator0PhaseMix = operator0Phase + operator1Scaled + operator2Scaled + operator3Scaled + feedbackMult * (operator0Output);\n\t\t\tconst operator0PhaseInt = operator0PhaseMix|0;\n\t\t\tconst operator0Index    = operator0PhaseInt & 255;\n\t\t\tconst operator0Sample   = sineWave[operator0Index];\n\t\t\toperator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);\n\t\t\tconst operator0Scaled   = operator0OutputMult * operator0Output;\n\t\n\t\t\tconst fmOutput = (operator0Scaled); // CARRIER OUTPUTS\n\t\t\t\n\t\t\tconst inputSample = fmOutput;\n\t\t\tconst sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\n\t\t\tfeedbackMult += feedbackDelta;\n\t\t\toperator0OutputMult += operator0OutputDelta;\n\t\t\toperator1OutputMult += operator1OutputDelta;\n\t\t\toperator2OutputMult += operator2OutputDelta;\n\t\t\toperator3OutputMult += operator3OutputDelta;\n\t\t\toperator0Phase += operator0PhaseDelta;\n\t\t\toperator1Phase += operator1PhaseDelta;\n\t\t\toperator2Phase += operator2PhaseDelta;\n\t\t\toperator3Phase += operator3PhaseDelta;\n\t\t\toperator0PhaseDelta *= operator0PhaseDeltaScale;\n\t\t\toperator1PhaseDelta *= operator1PhaseDeltaScale;\n\t\t\toperator2PhaseDelta *= operator2PhaseDeltaScale;\n\t\t\toperator3PhaseDelta *= operator3PhaseDeltaScale;\n\t\t\t\n\t\t\tconst output = sample * expression;\n\t\t\texpression += expressionDelta;\n\t\t\t\n\t\t\tdata[sampleIndex] += output;\n\t\t}\n\t\t\n\t\ttone.phases[0] = operator0Phase / 256;\n\t\ttone.phases[1] = operator1Phase / 256;\n\t\ttone.phases[2] = operator2Phase / 256;\n\t\ttone.phases[3] = operator3Phase / 256;\n\t\ttone.phaseDeltas[0] = operator0PhaseDelta / 256;\n\t\ttone.phaseDeltas[1] = operator1PhaseDelta / 256;\n\t\ttone.phaseDeltas[2] = operator2PhaseDelta / 256;\n\t\ttone.phaseDeltas[3] = operator3PhaseDelta / 256;\n\t\ttone.operatorExpressions[0] = operator0OutputMult;\n\t\ttone.operatorExpressions[1] = operator1OutputMult;\n\t\ttone.operatorExpressions[2] = operator2OutputMult;\n\t\ttone.operatorExpressions[3] = operator3OutputMult;\n\t\ttone.feedbackOutputs[0] = operator0Output;\n\t\ttone.feedbackOutputs[1] = operator1Output;\n\t\ttone.feedbackOutputs[2] = operator2Output;\n\t\ttone.feedbackOutputs[3] = operator3Output;\n\t\ttone.feedbackMult = feedbackMult;\n\t\ttone.expression = expression;\n\t\t\n\t\tsynth.sanitizeFilters(filters);\n\t\ttone.initialNoteFilterInput1 = initialFilterInput1;\n\t\ttone.initialNoteFilterInput2 = initialFilterInput2;\n\t}", function (Config, Synth) {
return (synth, bufferIndex, runLength, tone, instrument) => {
		const data = synth.tempMonoInstrumentSampleBuffer;
		const sineWave = Config.sineWave;
		
		// I'm adding 1000 to the phase to ensure that it's never negative even when modulated by other waves because negative numbers don't work with the modulus operator very well.
		let operator0Phase       = +((tone.phases[0] % 1) + 1000) * 256;
		let operator1Phase       = +((tone.phases[1] % 1) + 1000) * 256;
		let operator2Phase       = +((tone.phases[2] % 1) + 1000) * 256;
		let operator3Phase       = +((tone.phases[3] % 1) + 1000) * 256;
		let operator0PhaseDelta  = +tone.phaseDeltas[0] * 256;
		let operator1PhaseDelta  = +tone.phaseDeltas[1] * 256;
		let operator2PhaseDelta  = +tone.phaseDeltas[2] * 256;
		let operator3PhaseDelta  = +tone.phaseDeltas[3] * 256;
		let operator0PhaseDeltaScale = +tone.phaseDeltaScales[0];
		let operator1PhaseDeltaScale = +tone.phaseDeltaScales[1];
		let operator2PhaseDeltaScale = +tone.phaseDeltaScales[2];
		let operator3PhaseDeltaScale = +tone.phaseDeltaScales[3];
		let operator0OutputMult  = +tone.operatorExpressions[0];
		let operator1OutputMult  = +tone.operatorExpressions[1];
		let operator2OutputMult  = +tone.operatorExpressions[2];
		let operator3OutputMult  = +tone.operatorExpressions[3];
		const operator0OutputDelta = +tone.operatorExpressionDeltas[0];
		const operator1OutputDelta = +tone.operatorExpressionDeltas[1];
		const operator2OutputDelta = +tone.operatorExpressionDeltas[2];
		const operator3OutputDelta = +tone.operatorExpressionDeltas[3];
		let operator0Output      = +tone.feedbackOutputs[0];
		let operator1Output      = +tone.feedbackOutputs[1];
		let operator2Output      = +tone.feedbackOutputs[2];
		let operator3Output      = +tone.feedbackOutputs[3];
		let feedbackMult         = +tone.feedbackMult;
		const feedbackDelta      = +tone.feedbackDelta;
		let expression = +tone.expression;
		const expressionDelta = +tone.expressionDelta;
		
		const filters = tone.noteFilters;
		const filterCount = tone.noteFilterCount|0;
		let initialFilterInput1 = +tone.initialNoteFilterInput1;
		let initialFilterInput2 = +tone.initialNoteFilterInput2;
		const applyFilters = Synth.applyFilters;
		
		const stopIndex = bufferIndex + runLength;
		for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {

			const operator3PhaseMix = operator3Phase;
			const operator3PhaseInt = operator3PhaseMix|0;
			const operator3Index    = operator3PhaseInt & 255;
			const operator3Sample   = sineWave[operator3Index];
			operator3Output         = operator3Sample + (sineWave[operator3Index + 1] - operator3Sample) * (operator3PhaseMix - operator3PhaseInt);
			const operator3Scaled   = operator3OutputMult * operator3Output;
	

			const operator2PhaseMix = operator2Phase;
			const operator2PhaseInt = operator2PhaseMix|0;
			const operator2Index    = operator2PhaseInt & 255;
			const operator2Sample   = sineWave[operator2Index];
			operator2Output         = operator2Sample + (sineWave[operator2Index + 1] - operator2Sample) * (operator2PhaseMix - operator2PhaseInt);
			const operator2Scaled   = operator2OutputMult * operator2Output;
	

			const operator1PhaseMix = operator1Phase;
			const operator1PhaseInt = operator1PhaseMix|0;
			const operator1Index    = operator1PhaseInt & 255;
			const operator1Sample   = sineWave[operator1Index];
			operator1Output         = operator1Sample + (sineWave[operator1Index + 1] - operator1Sample) * (operator1PhaseMix - operator1PhaseInt);
			const operator1Scaled   = operator1OutputMult * operator1Output;
	

			const operator0PhaseMix = operator0Phase + operator1Scaled + operator2Scaled + operator3Scaled + feedbackMult * (operator0Output);
			const operator0PhaseInt = operator0PhaseMix|0;
			const operator0Index    = operator0PhaseInt & 255;
			const operator0Sample   = sineWave[operator0Index];
			operator0Output         = operator0Sample + (sineWave[operator0Index + 1] - operator0Sample) * (operator0PhaseMix - operator0PhaseInt);
			const operator0Scaled   = operator0OutputMult * operator0Output;
	
			const fmOutput = (operator0Scaled); // CARRIER OUTPUTS
			
			const inputSample = fmOutput;
			const sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
			initialFilterInput2 = initialFilterInput1;
			initialFilterInput1 = inputSample;
			
			feedbackMult += feedbackDelta;
			operator0OutputMult += operator0OutputDelta;
			operator1OutputMult += operator1OutputDelta;
			operator2OutputMult += operator2OutputDelta;
			operator3OutputMult += operator3OutputDelta;
			operator0Phase += operator0PhaseDelta;
			operator1Phase += operator1PhaseDelta;
			operator2Phase += operator2PhaseDelta;
			operator3Phase += operator3PhaseDelta;
			operator0PhaseDelta *= operator0PhaseDeltaScale;
			operator1PhaseDelta *= operator1PhaseDeltaScale;
			operator2PhaseDelta *= operator2PhaseDeltaScale;
			operator3PhaseDelta *= operator3PhaseDeltaScale;
			
			const output = sample * expression;
			expression += expressionDelta;
			
			data[sampleIndex] += output;
		}
		
		tone.phases[0] = operator0Phase / 256;
		tone.phases[1] = operator1Phase / 256;
		tone.phases[2] = operator2Phase / 256;
		tone.phases[3] = operator3Phase / 256;
		tone.phaseDeltas[0] = operator0PhaseDelta / 256;
		tone.phaseDeltas[1] = operator1PhaseDelta / 256;
		tone.phaseDeltas[2] = operator2PhaseDelta / 256;
		tone.phaseDeltas[3] = operator3PhaseDelta / 256;
		tone.operatorExpressions[0] = operator0OutputMult;
		tone.operatorExpressions[1] = operator1OutputMult;
		tone.operatorExpressions[2] = operator2OutputMult;
		tone.operatorExpressions[3] = operator3OutputMult;
		tone.feedbackOutputs[0] = operator0Output;
		tone.feedbackOutputs[1] = operator1Output;
		tone.feedbackOutputs[2] = operator2Output;
		tone.feedbackOutputs[3] = operator3Output;
		tone.feedbackMult = feedbackMult;
		tone.expression = expression;
		
		synth.sanitizeFilters(filters);
		tone.initialNoteFilterInput1 = initialFilterInput1;
		tone.initialNoteFilterInput2 = initialFilterInput2;
	}
  })
  add("return (synth, bufferIndex, runLength, tone, instrumentState) => {\n\t\t\t\tconst data = synth.tempMonoInstrumentSampleBuffer;\n\t\t\t\t\n\t\t\t\tlet pickedString0 = tone.pickedStrings[0];\n\t\t\t\tlet allPassSample0 = +pickedString0.allPassSample;\n\t\t\t\tlet allPassPrevInput0 = +pickedString0.allPassPrevInput;\n\t\t\t\tlet sustainFilterSample0 = +pickedString0.sustainFilterSample;\n\t\t\t\tlet sustainFilterPrevOutput20 = +pickedString0.sustainFilterPrevOutput2;\n\t\t\t\tlet sustainFilterPrevInput10 = +pickedString0.sustainFilterPrevInput1;\n\t\t\t\tlet sustainFilterPrevInput20 = +pickedString0.sustainFilterPrevInput2;\n\t\t\t\tlet fractionalDelaySample0 = +pickedString0.fractionalDelaySample;\n\t\t\t\tconst delayLine0 = pickedString0.delayLine;\n\t\t\t\tconst delayBufferMask0 = (delayLine0.length - 1) >> 0;\n\t\t\t\tlet delayIndex0 = pickedString0.delayIndex|0;\n\t\t\t\tdelayIndex0 = (delayIndex0 & delayBufferMask0) + delayLine0.length;\n\t\t\t\tlet delayLength0 = +pickedString0.prevDelayLength;\n\t\t\t\tconst delayLengthDelta0 = +pickedString0.delayLengthDelta;\n\t\t\t\tlet allPassG0 = +pickedString0.allPassG;\n\t\t\t\tlet sustainFilterA10 = +pickedString0.sustainFilterA1;\n\t\t\t\tlet sustainFilterA20 = +pickedString0.sustainFilterA2;\n\t\t\t\tlet sustainFilterB00 = +pickedString0.sustainFilterB0;\n\t\t\t\tlet sustainFilterB10 = +pickedString0.sustainFilterB1;\n\t\t\t\tlet sustainFilterB20 = +pickedString0.sustainFilterB2;\n\t\t\t\tconst allPassGDelta0 = +pickedString0.allPassGDelta;\n\t\t\t\tconst sustainFilterA1Delta0 = +pickedString0.sustainFilterA1Delta;\n\t\t\t\tconst sustainFilterA2Delta0 = +pickedString0.sustainFilterA2Delta;\n\t\t\t\tconst sustainFilterB0Delta0 = +pickedString0.sustainFilterB0Delta;\n\t\t\t\tconst sustainFilterB1Delta0 = +pickedString0.sustainFilterB1Delta;\n\t\t\t\tconst sustainFilterB2Delta0 = +pickedString0.sustainFilterB2Delta;\n\t\t\t\t\n\t\t\t\tlet expression = +tone.expression;\n\t\t\t\tconst expressionDelta = +tone.expressionDelta;\n\t\t\t\t\n\t\t\t\tconst unisonSign = tone.specialIntervalExpressionMult * instrumentState.unison.sign;\n\t\t\t\tconst delayResetOffset0 = pickedString0.delayResetOffset|0;\n\t\t\t\t\n\t\t\t\tconst filters = tone.noteFilters;\n\t\t\t\tconst filterCount = tone.noteFilterCount|0;\n\t\t\t\tlet initialFilterInput1 = +tone.initialNoteFilterInput1;\n\t\t\t\tlet initialFilterInput2 = +tone.initialNoteFilterInput2;\n\t\t\t\tconst applyFilters = Synth.applyFilters;\n\t\t\t\t\n\t\t\t\tconst stopIndex = bufferIndex + runLength;\n\t\t\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\t\t\t\t\tconst targetSampleTime0 = delayIndex0 - delayLength0;\n\t\t\t\t\tconst lowerIndex0 = (targetSampleTime0 + 0.125) | 0; // Offset to improve stability of all-pass filter.\n\t\t\t\t\tconst upperIndex0 = lowerIndex0 + 1;\n\t\t\t\t\tconst fractionalDelay0 = upperIndex0 - targetSampleTime0;\n\t\t\t\t\tconst fractionalDelayG0 = (1.0 - fractionalDelay0) / (1.0 + fractionalDelay0); // Inlined version of FilterCoefficients.prototype.allPass1stOrderFractionalDelay\n\t\t\t\t\tconst prevInput0 = delayLine0[lowerIndex0 & delayBufferMask0];\n\t\t\t\t\tconst input0 = delayLine0[upperIndex0 & delayBufferMask0];\n\t\t\t\t\tfractionalDelaySample0 = fractionalDelayG0 * input0 + prevInput0 - fractionalDelayG0 * fractionalDelaySample0;\n\t\t\t\t\t\n\t\t\t\t\tallPassSample0 = fractionalDelaySample0 * allPassG0 + allPassPrevInput0 - allPassG0 * allPassSample0;\n\t\t\t\t\tallPassPrevInput0 = fractionalDelaySample0;\n\t\t\t\t\t\n\t\t\t\t\tconst sustainFilterPrevOutput10 = sustainFilterSample0;\n\t\t\t\t\tsustainFilterSample0 = sustainFilterB00 * allPassSample0 + sustainFilterB10 * sustainFilterPrevInput10 + sustainFilterB20 * sustainFilterPrevInput20 - sustainFilterA10 * sustainFilterSample0 - sustainFilterA20 * sustainFilterPrevOutput20;\n\t\t\t\t\tsustainFilterPrevOutput20 = sustainFilterPrevOutput10;\n\t\t\t\t\tsustainFilterPrevInput20 = sustainFilterPrevInput10;\n\t\t\t\t\tsustainFilterPrevInput10 = allPassSample0;\n\t\t\t\t\t\n\t\t\t\t\tdelayLine0[delayIndex0 & delayBufferMask0] += sustainFilterSample0;\n\t\t\t\t\tdelayLine0[(delayIndex0 + delayResetOffset0) & delayBufferMask0] = 0.0;\n\t\t\t\t\tdelayIndex0++;\n\t\t\t\t\t\n\t\t\t\t\tconst inputSample = (fractionalDelaySample0) * expression;\n\t\t\t\t\tconst sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\t\tdata[sampleIndex] += sample;\n\t\t\t\t\t\n\t\t\t\t\texpression += expressionDelta;\n\t\t\t\t\tdelayLength0 += delayLengthDelta0;\n\t\t\t\t\tallPassG0 += allPassGDelta0;\n\t\t\t\t\tsustainFilterA10 += sustainFilterA1Delta0;\n\t\t\t\t\tsustainFilterA20 += sustainFilterA2Delta0;\n\t\t\t\t\tsustainFilterB00 += sustainFilterB0Delta0;\n\t\t\t\t\tsustainFilterB10 += sustainFilterB1Delta0;\n\t\t\t\t\tsustainFilterB20 += sustainFilterB2Delta0;\n\t\t\t\t}\n\t\t\t\t\n\t\t\t\t// Avoid persistent denormal or NaN values in the delay buffers and filter history.\n\t\t\t\tconst epsilon = (1.0e-24);\n\t\t\t\tif (!Number.isFinite(allPassSample0) || Math.abs(allPassSample0) < epsilon) allPassSample0 = 0.0;\n\t\t\t\tif (!Number.isFinite(allPassPrevInput0) || Math.abs(allPassPrevInput0) < epsilon) allPassPrevInput0 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterSample0) || Math.abs(sustainFilterSample0) < epsilon) sustainFilterSample0 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevOutput20) || Math.abs(sustainFilterPrevOutput20) < epsilon) sustainFilterPrevOutput20 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevInput10) || Math.abs(sustainFilterPrevInput10) < epsilon) sustainFilterPrevInput10 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevInput20) || Math.abs(sustainFilterPrevInput20) < epsilon) sustainFilterPrevInput20 = 0.0;\n\t\t\t\tif (!Number.isFinite(fractionalDelaySample0) || Math.abs(fractionalDelaySample0) < epsilon) fractionalDelaySample0 = 0.0;\n\t\t\t\tpickedString0.allPassSample = allPassSample0;\n\t\t\t\tpickedString0.allPassPrevInput = allPassPrevInput0;\n\t\t\t\tpickedString0.sustainFilterSample = sustainFilterSample0;\n\t\t\t\tpickedString0.sustainFilterPrevOutput2 = sustainFilterPrevOutput20;\n\t\t\t\tpickedString0.sustainFilterPrevInput1 = sustainFilterPrevInput10;\n\t\t\t\tpickedString0.sustainFilterPrevInput2 = sustainFilterPrevInput20;\n\t\t\t\tpickedString0.fractionalDelaySample = fractionalDelaySample0;\n\t\t\t\tpickedString0.delayIndex = delayIndex0;\n\t\t\t\tpickedString0.prevDelayLength = delayLength0;\n\t\t\t\tpickedString0.allPassG = allPassG0;\n\t\t\t\tpickedString0.sustainFilterA1 = sustainFilterA10;\n\t\t\t\tpickedString0.sustainFilterA2 = sustainFilterA20;\n\t\t\t\tpickedString0.sustainFilterB0 = sustainFilterB00;\n\t\t\t\tpickedString0.sustainFilterB1 = sustainFilterB10;\n\t\t\t\tpickedString0.sustainFilterB2 = sustainFilterB20;\n\t\t\t\t\n\t\t\t\ttone.expression = expression;\n\t\t\t\t\n\t\t\t\tsynth.sanitizeFilters(filters);\n\t\t\t\ttone.initialNoteFilterInput1 = initialFilterInput1;\n\t\t\t\ttone.initialNoteFilterInput2 = initialFilterInput2;\n\t\t\t}", function (Config, Synth) {
return (synth, bufferIndex, runLength, tone, instrumentState) => {
				const data = synth.tempMonoInstrumentSampleBuffer;
				
				let pickedString0 = tone.pickedStrings[0];
				let allPassSample0 = +pickedString0.allPassSample;
				let allPassPrevInput0 = +pickedString0.allPassPrevInput;
				let sustainFilterSample0 = +pickedString0.sustainFilterSample;
				let sustainFilterPrevOutput20 = +pickedString0.sustainFilterPrevOutput2;
				let sustainFilterPrevInput10 = +pickedString0.sustainFilterPrevInput1;
				let sustainFilterPrevInput20 = +pickedString0.sustainFilterPrevInput2;
				let fractionalDelaySample0 = +pickedString0.fractionalDelaySample;
				const delayLine0 = pickedString0.delayLine;
				const delayBufferMask0 = (delayLine0.length - 1) >> 0;
				let delayIndex0 = pickedString0.delayIndex|0;
				delayIndex0 = (delayIndex0 & delayBufferMask0) + delayLine0.length;
				let delayLength0 = +pickedString0.prevDelayLength;
				const delayLengthDelta0 = +pickedString0.delayLengthDelta;
				let allPassG0 = +pickedString0.allPassG;
				let sustainFilterA10 = +pickedString0.sustainFilterA1;
				let sustainFilterA20 = +pickedString0.sustainFilterA2;
				let sustainFilterB00 = +pickedString0.sustainFilterB0;
				let sustainFilterB10 = +pickedString0.sustainFilterB1;
				let sustainFilterB20 = +pickedString0.sustainFilterB2;
				const allPassGDelta0 = +pickedString0.allPassGDelta;
				const sustainFilterA1Delta0 = +pickedString0.sustainFilterA1Delta;
				const sustainFilterA2Delta0 = +pickedString0.sustainFilterA2Delta;
				const sustainFilterB0Delta0 = +pickedString0.sustainFilterB0Delta;
				const sustainFilterB1Delta0 = +pickedString0.sustainFilterB1Delta;
				const sustainFilterB2Delta0 = +pickedString0.sustainFilterB2Delta;
				
				let expression = +tone.expression;
				const expressionDelta = +tone.expressionDelta;
				
				const unisonSign = tone.specialIntervalExpressionMult * instrumentState.unison.sign;
				const delayResetOffset0 = pickedString0.delayResetOffset|0;
				
				const filters = tone.noteFilters;
				const filterCount = tone.noteFilterCount|0;
				let initialFilterInput1 = +tone.initialNoteFilterInput1;
				let initialFilterInput2 = +tone.initialNoteFilterInput2;
				const applyFilters = Synth.applyFilters;
				
				const stopIndex = bufferIndex + runLength;
				for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {
					const targetSampleTime0 = delayIndex0 - delayLength0;
					const lowerIndex0 = (targetSampleTime0 + 0.125) | 0; // Offset to improve stability of all-pass filter.
					const upperIndex0 = lowerIndex0 + 1;
					const fractionalDelay0 = upperIndex0 - targetSampleTime0;
					const fractionalDelayG0 = (1.0 - fractionalDelay0) / (1.0 + fractionalDelay0); // Inlined version of FilterCoefficients.prototype.allPass1stOrderFractionalDelay
					const prevInput0 = delayLine0[lowerIndex0 & delayBufferMask0];
					const input0 = delayLine0[upperIndex0 & delayBufferMask0];
					fractionalDelaySample0 = fractionalDelayG0 * input0 + prevInput0 - fractionalDelayG0 * fractionalDelaySample0;
					
					allPassSample0 = fractionalDelaySample0 * allPassG0 + allPassPrevInput0 - allPassG0 * allPassSample0;
					allPassPrevInput0 = fractionalDelaySample0;
					
					const sustainFilterPrevOutput10 = sustainFilterSample0;
					sustainFilterSample0 = sustainFilterB00 * allPassSample0 + sustainFilterB10 * sustainFilterPrevInput10 + sustainFilterB20 * sustainFilterPrevInput20 - sustainFilterA10 * sustainFilterSample0 - sustainFilterA20 * sustainFilterPrevOutput20;
					sustainFilterPrevOutput20 = sustainFilterPrevOutput10;
					sustainFilterPrevInput20 = sustainFilterPrevInput10;
					sustainFilterPrevInput10 = allPassSample0;
					
					delayLine0[delayIndex0 & delayBufferMask0] += sustainFilterSample0;
					delayLine0[(delayIndex0 + delayResetOffset0) & delayBufferMask0] = 0.0;
					delayIndex0++;
					
					const inputSample = (fractionalDelaySample0) * expression;
					const sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
					initialFilterInput2 = initialFilterInput1;
					initialFilterInput1 = inputSample;
					data[sampleIndex] += sample;
					
					expression += expressionDelta;
					delayLength0 += delayLengthDelta0;
					allPassG0 += allPassGDelta0;
					sustainFilterA10 += sustainFilterA1Delta0;
					sustainFilterA20 += sustainFilterA2Delta0;
					sustainFilterB00 += sustainFilterB0Delta0;
					sustainFilterB10 += sustainFilterB1Delta0;
					sustainFilterB20 += sustainFilterB2Delta0;
				}
				
				// Avoid persistent denormal or NaN values in the delay buffers and filter history.
				const epsilon = (1.0e-24);
				if (!Number.isFinite(allPassSample0) || Math.abs(allPassSample0) < epsilon) allPassSample0 = 0.0;
				if (!Number.isFinite(allPassPrevInput0) || Math.abs(allPassPrevInput0) < epsilon) allPassPrevInput0 = 0.0;
				if (!Number.isFinite(sustainFilterSample0) || Math.abs(sustainFilterSample0) < epsilon) sustainFilterSample0 = 0.0;
				if (!Number.isFinite(sustainFilterPrevOutput20) || Math.abs(sustainFilterPrevOutput20) < epsilon) sustainFilterPrevOutput20 = 0.0;
				if (!Number.isFinite(sustainFilterPrevInput10) || Math.abs(sustainFilterPrevInput10) < epsilon) sustainFilterPrevInput10 = 0.0;
				if (!Number.isFinite(sustainFilterPrevInput20) || Math.abs(sustainFilterPrevInput20) < epsilon) sustainFilterPrevInput20 = 0.0;
				if (!Number.isFinite(fractionalDelaySample0) || Math.abs(fractionalDelaySample0) < epsilon) fractionalDelaySample0 = 0.0;
				pickedString0.allPassSample = allPassSample0;
				pickedString0.allPassPrevInput = allPassPrevInput0;
				pickedString0.sustainFilterSample = sustainFilterSample0;
				pickedString0.sustainFilterPrevOutput2 = sustainFilterPrevOutput20;
				pickedString0.sustainFilterPrevInput1 = sustainFilterPrevInput10;
				pickedString0.sustainFilterPrevInput2 = sustainFilterPrevInput20;
				pickedString0.fractionalDelaySample = fractionalDelaySample0;
				pickedString0.delayIndex = delayIndex0;
				pickedString0.prevDelayLength = delayLength0;
				pickedString0.allPassG = allPassG0;
				pickedString0.sustainFilterA1 = sustainFilterA10;
				pickedString0.sustainFilterA2 = sustainFilterA20;
				pickedString0.sustainFilterB0 = sustainFilterB00;
				pickedString0.sustainFilterB1 = sustainFilterB10;
				pickedString0.sustainFilterB2 = sustainFilterB20;
				
				tone.expression = expression;
				
				synth.sanitizeFilters(filters);
				tone.initialNoteFilterInput1 = initialFilterInput1;
				tone.initialNoteFilterInput2 = initialFilterInput2;
			}
  })
  add("return (synth, bufferIndex, runLength, tone, instrumentState) => {\n\t\t\t\tconst data = synth.tempMonoInstrumentSampleBuffer;\n\t\t\t\t\n\t\t\t\tlet pickedString0 = tone.pickedStrings[0];\n\t\t\t\tlet pickedString1 = tone.pickedStrings[1];\n\t\t\t\tlet allPassSample0 = +pickedString0.allPassSample;\n\t\t\t\tlet allPassSample1 = +pickedString1.allPassSample;\n\t\t\t\tlet allPassPrevInput0 = +pickedString0.allPassPrevInput;\n\t\t\t\tlet allPassPrevInput1 = +pickedString1.allPassPrevInput;\n\t\t\t\tlet sustainFilterSample0 = +pickedString0.sustainFilterSample;\n\t\t\t\tlet sustainFilterSample1 = +pickedString1.sustainFilterSample;\n\t\t\t\tlet sustainFilterPrevOutput20 = +pickedString0.sustainFilterPrevOutput2;\n\t\t\t\tlet sustainFilterPrevOutput21 = +pickedString1.sustainFilterPrevOutput2;\n\t\t\t\tlet sustainFilterPrevInput10 = +pickedString0.sustainFilterPrevInput1;\n\t\t\t\tlet sustainFilterPrevInput11 = +pickedString1.sustainFilterPrevInput1;\n\t\t\t\tlet sustainFilterPrevInput20 = +pickedString0.sustainFilterPrevInput2;\n\t\t\t\tlet sustainFilterPrevInput21 = +pickedString1.sustainFilterPrevInput2;\n\t\t\t\tlet fractionalDelaySample0 = +pickedString0.fractionalDelaySample;\n\t\t\t\tlet fractionalDelaySample1 = +pickedString1.fractionalDelaySample;\n\t\t\t\tconst delayLine0 = pickedString0.delayLine;\n\t\t\t\tconst delayLine1 = pickedString1.delayLine;\n\t\t\t\tconst delayBufferMask0 = (delayLine0.length - 1) >> 0;\n\t\t\t\tconst delayBufferMask1 = (delayLine1.length - 1) >> 0;\n\t\t\t\tlet delayIndex0 = pickedString0.delayIndex|0;\n\t\t\t\tlet delayIndex1 = pickedString1.delayIndex|0;\n\t\t\t\tdelayIndex0 = (delayIndex0 & delayBufferMask0) + delayLine0.length;\n\t\t\t\tdelayIndex1 = (delayIndex1 & delayBufferMask1) + delayLine1.length;\n\t\t\t\tlet delayLength0 = +pickedString0.prevDelayLength;\n\t\t\t\tlet delayLength1 = +pickedString1.prevDelayLength;\n\t\t\t\tconst delayLengthDelta0 = +pickedString0.delayLengthDelta;\n\t\t\t\tconst delayLengthDelta1 = +pickedString1.delayLengthDelta;\n\t\t\t\tlet allPassG0 = +pickedString0.allPassG;\n\t\t\t\tlet allPassG1 = +pickedString1.allPassG;\n\t\t\t\tlet sustainFilterA10 = +pickedString0.sustainFilterA1;\n\t\t\t\tlet sustainFilterA11 = +pickedString1.sustainFilterA1;\n\t\t\t\tlet sustainFilterA20 = +pickedString0.sustainFilterA2;\n\t\t\t\tlet sustainFilterA21 = +pickedString1.sustainFilterA2;\n\t\t\t\tlet sustainFilterB00 = +pickedString0.sustainFilterB0;\n\t\t\t\tlet sustainFilterB01 = +pickedString1.sustainFilterB0;\n\t\t\t\tlet sustainFilterB10 = +pickedString0.sustainFilterB1;\n\t\t\t\tlet sustainFilterB11 = +pickedString1.sustainFilterB1;\n\t\t\t\tlet sustainFilterB20 = +pickedString0.sustainFilterB2;\n\t\t\t\tlet sustainFilterB21 = +pickedString1.sustainFilterB2;\n\t\t\t\tconst allPassGDelta0 = +pickedString0.allPassGDelta;\n\t\t\t\tconst allPassGDelta1 = +pickedString1.allPassGDelta;\n\t\t\t\tconst sustainFilterA1Delta0 = +pickedString0.sustainFilterA1Delta;\n\t\t\t\tconst sustainFilterA1Delta1 = +pickedString1.sustainFilterA1Delta;\n\t\t\t\tconst sustainFilterA2Delta0 = +pickedString0.sustainFilterA2Delta;\n\t\t\t\tconst sustainFilterA2Delta1 = +pickedString1.sustainFilterA2Delta;\n\t\t\t\tconst sustainFilterB0Delta0 = +pickedString0.sustainFilterB0Delta;\n\t\t\t\tconst sustainFilterB0Delta1 = +pickedString1.sustainFilterB0Delta;\n\t\t\t\tconst sustainFilterB1Delta0 = +pickedString0.sustainFilterB1Delta;\n\t\t\t\tconst sustainFilterB1Delta1 = +pickedString1.sustainFilterB1Delta;\n\t\t\t\tconst sustainFilterB2Delta0 = +pickedString0.sustainFilterB2Delta;\n\t\t\t\tconst sustainFilterB2Delta1 = +pickedString1.sustainFilterB2Delta;\n\t\t\t\t\n\t\t\t\tlet expression = +tone.expression;\n\t\t\t\tconst expressionDelta = +tone.expressionDelta;\n\t\t\t\t\n\t\t\t\tconst unisonSign = tone.specialIntervalExpressionMult * instrumentState.unison.sign;\n\t\t\t\tconst delayResetOffset0 = pickedString0.delayResetOffset|0;\n\t\t\t\tconst delayResetOffset1 = pickedString1.delayResetOffset|0;\n\t\t\t\t\n\t\t\t\tconst filters = tone.noteFilters;\n\t\t\t\tconst filterCount = tone.noteFilterCount|0;\n\t\t\t\tlet initialFilterInput1 = +tone.initialNoteFilterInput1;\n\t\t\t\tlet initialFilterInput2 = +tone.initialNoteFilterInput2;\n\t\t\t\tconst applyFilters = Synth.applyFilters;\n\t\t\t\t\n\t\t\t\tconst stopIndex = bufferIndex + runLength;\n\t\t\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\t\t\t\t\tconst targetSampleTime0 = delayIndex0 - delayLength0;\n\t\t\t\t\tconst targetSampleTime1 = delayIndex1 - delayLength1;\n\t\t\t\t\tconst lowerIndex0 = (targetSampleTime0 + 0.125) | 0; // Offset to improve stability of all-pass filter.\n\t\t\t\t\tconst lowerIndex1 = (targetSampleTime1 + 0.125) | 0; // Offset to improve stability of all-pass filter.\n\t\t\t\t\tconst upperIndex0 = lowerIndex0 + 1;\n\t\t\t\t\tconst upperIndex1 = lowerIndex1 + 1;\n\t\t\t\t\tconst fractionalDelay0 = upperIndex0 - targetSampleTime0;\n\t\t\t\t\tconst fractionalDelay1 = upperIndex1 - targetSampleTime1;\n\t\t\t\t\tconst fractionalDelayG0 = (1.0 - fractionalDelay0) / (1.0 + fractionalDelay0); // Inlined version of FilterCoefficients.prototype.allPass1stOrderFractionalDelay\n\t\t\t\t\tconst fractionalDelayG1 = (1.0 - fractionalDelay1) / (1.0 + fractionalDelay1); // Inlined version of FilterCoefficients.prototype.allPass1stOrderFractionalDelay\n\t\t\t\t\tconst prevInput0 = delayLine0[lowerIndex0 & delayBufferMask0];\n\t\t\t\t\tconst prevInput1 = delayLine1[lowerIndex1 & delayBufferMask1];\n\t\t\t\t\tconst input0 = delayLine0[upperIndex0 & delayBufferMask0];\n\t\t\t\t\tconst input1 = delayLine1[upperIndex1 & delayBufferMask1];\n\t\t\t\t\tfractionalDelaySample0 = fractionalDelayG0 * input0 + prevInput0 - fractionalDelayG0 * fractionalDelaySample0;\n\t\t\t\t\tfractionalDelaySample1 = fractionalDelayG1 * input1 + prevInput1 - fractionalDelayG1 * fractionalDelaySample1;\n\t\t\t\t\t\n\t\t\t\t\tallPassSample0 = fractionalDelaySample0 * allPassG0 + allPassPrevInput0 - allPassG0 * allPassSample0;\n\t\t\t\t\tallPassSample1 = fractionalDelaySample1 * allPassG1 + allPassPrevInput1 - allPassG1 * allPassSample1;\n\t\t\t\t\tallPassPrevInput0 = fractionalDelaySample0;\n\t\t\t\t\tallPassPrevInput1 = fractionalDelaySample1;\n\t\t\t\t\t\n\t\t\t\t\tconst sustainFilterPrevOutput10 = sustainFilterSample0;\n\t\t\t\t\tconst sustainFilterPrevOutput11 = sustainFilterSample1;\n\t\t\t\t\tsustainFilterSample0 = sustainFilterB00 * allPassSample0 + sustainFilterB10 * sustainFilterPrevInput10 + sustainFilterB20 * sustainFilterPrevInput20 - sustainFilterA10 * sustainFilterSample0 - sustainFilterA20 * sustainFilterPrevOutput20;\n\t\t\t\t\tsustainFilterSample1 = sustainFilterB01 * allPassSample1 + sustainFilterB11 * sustainFilterPrevInput11 + sustainFilterB21 * sustainFilterPrevInput21 - sustainFilterA11 * sustainFilterSample1 - sustainFilterA21 * sustainFilterPrevOutput21;\n\t\t\t\t\tsustainFilterPrevOutput20 = sustainFilterPrevOutput10;\n\t\t\t\t\tsustainFilterPrevOutput21 = sustainFilterPrevOutput11;\n\t\t\t\t\tsustainFilterPrevInput20 = sustainFilterPrevInput10;\n\t\t\t\t\tsustainFilterPrevInput21 = sustainFilterPrevInput11;\n\t\t\t\t\tsustainFilterPrevInput10 = allPassSample0;\n\t\t\t\t\tsustainFilterPrevInput11 = allPassSample1;\n\t\t\t\t\t\n\t\t\t\t\tdelayLine0[delayIndex0 & delayBufferMask0] += sustainFilterSample0;\n\t\t\t\t\tdelayLine1[delayIndex1 & delayBufferMask1] += sustainFilterSample1;\n\t\t\t\t\tdelayLine0[(delayIndex0 + delayResetOffset0) & delayBufferMask0] = 0.0;\n\t\t\t\t\tdelayLine1[(delayIndex1 + delayResetOffset1) & delayBufferMask1] = 0.0;\n\t\t\t\t\tdelayIndex0++;\n\t\t\t\t\tdelayIndex1++;\n\t\t\t\t\t\n\t\t\t\t\tconst inputSample = (fractionalDelaySample0 + fractionalDelaySample1 * unisonSign) * expression;\n\t\t\t\t\tconst sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\t\tdata[sampleIndex] += sample;\n\t\t\t\t\t\n\t\t\t\t\texpression += expressionDelta;\n\t\t\t\t\tdelayLength0 += delayLengthDelta0;\n\t\t\t\t\tdelayLength1 += delayLengthDelta1;\n\t\t\t\t\tallPassG0 += allPassGDelta0;\n\t\t\t\t\tallPassG1 += allPassGDelta1;\n\t\t\t\t\tsustainFilterA10 += sustainFilterA1Delta0;\n\t\t\t\t\tsustainFilterA11 += sustainFilterA1Delta1;\n\t\t\t\t\tsustainFilterA20 += sustainFilterA2Delta0;\n\t\t\t\t\tsustainFilterA21 += sustainFilterA2Delta1;\n\t\t\t\t\tsustainFilterB00 += sustainFilterB0Delta0;\n\t\t\t\t\tsustainFilterB01 += sustainFilterB0Delta1;\n\t\t\t\t\tsustainFilterB10 += sustainFilterB1Delta0;\n\t\t\t\t\tsustainFilterB11 += sustainFilterB1Delta1;\n\t\t\t\t\tsustainFilterB20 += sustainFilterB2Delta0;\n\t\t\t\t\tsustainFilterB21 += sustainFilterB2Delta1;\n\t\t\t\t}\n\t\t\t\t\n\t\t\t\t// Avoid persistent denormal or NaN values in the delay buffers and filter history.\n\t\t\t\tconst epsilon = (1.0e-24);\n\t\t\t\tif (!Number.isFinite(allPassSample0) || Math.abs(allPassSample0) < epsilon) allPassSample0 = 0.0;\n\t\t\t\tif (!Number.isFinite(allPassSample1) || Math.abs(allPassSample1) < epsilon) allPassSample1 = 0.0;\n\t\t\t\tif (!Number.isFinite(allPassPrevInput0) || Math.abs(allPassPrevInput0) < epsilon) allPassPrevInput0 = 0.0;\n\t\t\t\tif (!Number.isFinite(allPassPrevInput1) || Math.abs(allPassPrevInput1) < epsilon) allPassPrevInput1 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterSample0) || Math.abs(sustainFilterSample0) < epsilon) sustainFilterSample0 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterSample1) || Math.abs(sustainFilterSample1) < epsilon) sustainFilterSample1 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevOutput20) || Math.abs(sustainFilterPrevOutput20) < epsilon) sustainFilterPrevOutput20 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevOutput21) || Math.abs(sustainFilterPrevOutput21) < epsilon) sustainFilterPrevOutput21 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevInput10) || Math.abs(sustainFilterPrevInput10) < epsilon) sustainFilterPrevInput10 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevInput11) || Math.abs(sustainFilterPrevInput11) < epsilon) sustainFilterPrevInput11 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevInput20) || Math.abs(sustainFilterPrevInput20) < epsilon) sustainFilterPrevInput20 = 0.0;\n\t\t\t\tif (!Number.isFinite(sustainFilterPrevInput21) || Math.abs(sustainFilterPrevInput21) < epsilon) sustainFilterPrevInput21 = 0.0;\n\t\t\t\tif (!Number.isFinite(fractionalDelaySample0) || Math.abs(fractionalDelaySample0) < epsilon) fractionalDelaySample0 = 0.0;\n\t\t\t\tif (!Number.isFinite(fractionalDelaySample1) || Math.abs(fractionalDelaySample1) < epsilon) fractionalDelaySample1 = 0.0;\n\t\t\t\tpickedString0.allPassSample = allPassSample0;\n\t\t\t\tpickedString1.allPassSample = allPassSample1;\n\t\t\t\tpickedString0.allPassPrevInput = allPassPrevInput0;\n\t\t\t\tpickedString1.allPassPrevInput = allPassPrevInput1;\n\t\t\t\tpickedString0.sustainFilterSample = sustainFilterSample0;\n\t\t\t\tpickedString1.sustainFilterSample = sustainFilterSample1;\n\t\t\t\tpickedString0.sustainFilterPrevOutput2 = sustainFilterPrevOutput20;\n\t\t\t\tpickedString1.sustainFilterPrevOutput2 = sustainFilterPrevOutput21;\n\t\t\t\tpickedString0.sustainFilterPrevInput1 = sustainFilterPrevInput10;\n\t\t\t\tpickedString1.sustainFilterPrevInput1 = sustainFilterPrevInput11;\n\t\t\t\tpickedString0.sustainFilterPrevInput2 = sustainFilterPrevInput20;\n\t\t\t\tpickedString1.sustainFilterPrevInput2 = sustainFilterPrevInput21;\n\t\t\t\tpickedString0.fractionalDelaySample = fractionalDelaySample0;\n\t\t\t\tpickedString1.fractionalDelaySample = fractionalDelaySample1;\n\t\t\t\tpickedString0.delayIndex = delayIndex0;\n\t\t\t\tpickedString1.delayIndex = delayIndex1;\n\t\t\t\tpickedString0.prevDelayLength = delayLength0;\n\t\t\t\tpickedString1.prevDelayLength = delayLength1;\n\t\t\t\tpickedString0.allPassG = allPassG0;\n\t\t\t\tpickedString1.allPassG = allPassG1;\n\t\t\t\tpickedString0.sustainFilterA1 = sustainFilterA10;\n\t\t\t\tpickedString1.sustainFilterA1 = sustainFilterA11;\n\t\t\t\tpickedString0.sustainFilterA2 = sustainFilterA20;\n\t\t\t\tpickedString1.sustainFilterA2 = sustainFilterA21;\n\t\t\t\tpickedString0.sustainFilterB0 = sustainFilterB00;\n\t\t\t\tpickedString1.sustainFilterB0 = sustainFilterB01;\n\t\t\t\tpickedString0.sustainFilterB1 = sustainFilterB10;\n\t\t\t\tpickedString1.sustainFilterB1 = sustainFilterB11;\n\t\t\t\tpickedString0.sustainFilterB2 = sustainFilterB20;\n\t\t\t\tpickedString1.sustainFilterB2 = sustainFilterB21;\n\t\t\t\t\n\t\t\t\ttone.expression = expression;\n\t\t\t\t\n\t\t\t\tsynth.sanitizeFilters(filters);\n\t\t\t\ttone.initialNoteFilterInput1 = initialFilterInput1;\n\t\t\t\ttone.initialNoteFilterInput2 = initialFilterInput2;\n\t\t\t}", function (Config, Synth) {
return (synth, bufferIndex, runLength, tone, instrumentState) => {
				const data = synth.tempMonoInstrumentSampleBuffer;
				
				let pickedString0 = tone.pickedStrings[0];
				let pickedString1 = tone.pickedStrings[1];
				let allPassSample0 = +pickedString0.allPassSample;
				let allPassSample1 = +pickedString1.allPassSample;
				let allPassPrevInput0 = +pickedString0.allPassPrevInput;
				let allPassPrevInput1 = +pickedString1.allPassPrevInput;
				let sustainFilterSample0 = +pickedString0.sustainFilterSample;
				let sustainFilterSample1 = +pickedString1.sustainFilterSample;
				let sustainFilterPrevOutput20 = +pickedString0.sustainFilterPrevOutput2;
				let sustainFilterPrevOutput21 = +pickedString1.sustainFilterPrevOutput2;
				let sustainFilterPrevInput10 = +pickedString0.sustainFilterPrevInput1;
				let sustainFilterPrevInput11 = +pickedString1.sustainFilterPrevInput1;
				let sustainFilterPrevInput20 = +pickedString0.sustainFilterPrevInput2;
				let sustainFilterPrevInput21 = +pickedString1.sustainFilterPrevInput2;
				let fractionalDelaySample0 = +pickedString0.fractionalDelaySample;
				let fractionalDelaySample1 = +pickedString1.fractionalDelaySample;
				const delayLine0 = pickedString0.delayLine;
				const delayLine1 = pickedString1.delayLine;
				const delayBufferMask0 = (delayLine0.length - 1) >> 0;
				const delayBufferMask1 = (delayLine1.length - 1) >> 0;
				let delayIndex0 = pickedString0.delayIndex|0;
				let delayIndex1 = pickedString1.delayIndex|0;
				delayIndex0 = (delayIndex0 & delayBufferMask0) + delayLine0.length;
				delayIndex1 = (delayIndex1 & delayBufferMask1) + delayLine1.length;
				let delayLength0 = +pickedString0.prevDelayLength;
				let delayLength1 = +pickedString1.prevDelayLength;
				const delayLengthDelta0 = +pickedString0.delayLengthDelta;
				const delayLengthDelta1 = +pickedString1.delayLengthDelta;
				let allPassG0 = +pickedString0.allPassG;
				let allPassG1 = +pickedString1.allPassG;
				let sustainFilterA10 = +pickedString0.sustainFilterA1;
				let sustainFilterA11 = +pickedString1.sustainFilterA1;
				let sustainFilterA20 = +pickedString0.sustainFilterA2;
				let sustainFilterA21 = +pickedString1.sustainFilterA2;
				let sustainFilterB00 = +pickedString0.sustainFilterB0;
				let sustainFilterB01 = +pickedString1.sustainFilterB0;
				let sustainFilterB10 = +pickedString0.sustainFilterB1;
				let sustainFilterB11 = +pickedString1.sustainFilterB1;
				let sustainFilterB20 = +pickedString0.sustainFilterB2;
				let sustainFilterB21 = +pickedString1.sustainFilterB2;
				const allPassGDelta0 = +pickedString0.allPassGDelta;
				const allPassGDelta1 = +pickedString1.allPassGDelta;
				const sustainFilterA1Delta0 = +pickedString0.sustainFilterA1Delta;
				const sustainFilterA1Delta1 = +pickedString1.sustainFilterA1Delta;
				const sustainFilterA2Delta0 = +pickedString0.sustainFilterA2Delta;
				const sustainFilterA2Delta1 = +pickedString1.sustainFilterA2Delta;
				const sustainFilterB0Delta0 = +pickedString0.sustainFilterB0Delta;
				const sustainFilterB0Delta1 = +pickedString1.sustainFilterB0Delta;
				const sustainFilterB1Delta0 = +pickedString0.sustainFilterB1Delta;
				const sustainFilterB1Delta1 = +pickedString1.sustainFilterB1Delta;
				const sustainFilterB2Delta0 = +pickedString0.sustainFilterB2Delta;
				const sustainFilterB2Delta1 = +pickedString1.sustainFilterB2Delta;
				
				let expression = +tone.expression;
				const expressionDelta = +tone.expressionDelta;
				
				const unisonSign = tone.specialIntervalExpressionMult * instrumentState.unison.sign;
				const delayResetOffset0 = pickedString0.delayResetOffset|0;
				const delayResetOffset1 = pickedString1.delayResetOffset|0;
				
				const filters = tone.noteFilters;
				const filterCount = tone.noteFilterCount|0;
				let initialFilterInput1 = +tone.initialNoteFilterInput1;
				let initialFilterInput2 = +tone.initialNoteFilterInput2;
				const applyFilters = Synth.applyFilters;
				
				const stopIndex = bufferIndex + runLength;
				for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {
					const targetSampleTime0 = delayIndex0 - delayLength0;
					const targetSampleTime1 = delayIndex1 - delayLength1;
					const lowerIndex0 = (targetSampleTime0 + 0.125) | 0; // Offset to improve stability of all-pass filter.
					const lowerIndex1 = (targetSampleTime1 + 0.125) | 0; // Offset to improve stability of all-pass filter.
					const upperIndex0 = lowerIndex0 + 1;
					const upperIndex1 = lowerIndex1 + 1;
					const fractionalDelay0 = upperIndex0 - targetSampleTime0;
					const fractionalDelay1 = upperIndex1 - targetSampleTime1;
					const fractionalDelayG0 = (1.0 - fractionalDelay0) / (1.0 + fractionalDelay0); // Inlined version of FilterCoefficients.prototype.allPass1stOrderFractionalDelay
					const fractionalDelayG1 = (1.0 - fractionalDelay1) / (1.0 + fractionalDelay1); // Inlined version of FilterCoefficients.prototype.allPass1stOrderFractionalDelay
					const prevInput0 = delayLine0[lowerIndex0 & delayBufferMask0];
					const prevInput1 = delayLine1[lowerIndex1 & delayBufferMask1];
					const input0 = delayLine0[upperIndex0 & delayBufferMask0];
					const input1 = delayLine1[upperIndex1 & delayBufferMask1];
					fractionalDelaySample0 = fractionalDelayG0 * input0 + prevInput0 - fractionalDelayG0 * fractionalDelaySample0;
					fractionalDelaySample1 = fractionalDelayG1 * input1 + prevInput1 - fractionalDelayG1 * fractionalDelaySample1;
					
					allPassSample0 = fractionalDelaySample0 * allPassG0 + allPassPrevInput0 - allPassG0 * allPassSample0;
					allPassSample1 = fractionalDelaySample1 * allPassG1 + allPassPrevInput1 - allPassG1 * allPassSample1;
					allPassPrevInput0 = fractionalDelaySample0;
					allPassPrevInput1 = fractionalDelaySample1;
					
					const sustainFilterPrevOutput10 = sustainFilterSample0;
					const sustainFilterPrevOutput11 = sustainFilterSample1;
					sustainFilterSample0 = sustainFilterB00 * allPassSample0 + sustainFilterB10 * sustainFilterPrevInput10 + sustainFilterB20 * sustainFilterPrevInput20 - sustainFilterA10 * sustainFilterSample0 - sustainFilterA20 * sustainFilterPrevOutput20;
					sustainFilterSample1 = sustainFilterB01 * allPassSample1 + sustainFilterB11 * sustainFilterPrevInput11 + sustainFilterB21 * sustainFilterPrevInput21 - sustainFilterA11 * sustainFilterSample1 - sustainFilterA21 * sustainFilterPrevOutput21;
					sustainFilterPrevOutput20 = sustainFilterPrevOutput10;
					sustainFilterPrevOutput21 = sustainFilterPrevOutput11;
					sustainFilterPrevInput20 = sustainFilterPrevInput10;
					sustainFilterPrevInput21 = sustainFilterPrevInput11;
					sustainFilterPrevInput10 = allPassSample0;
					sustainFilterPrevInput11 = allPassSample1;
					
					delayLine0[delayIndex0 & delayBufferMask0] += sustainFilterSample0;
					delayLine1[delayIndex1 & delayBufferMask1] += sustainFilterSample1;
					delayLine0[(delayIndex0 + delayResetOffset0) & delayBufferMask0] = 0.0;
					delayLine1[(delayIndex1 + delayResetOffset1) & delayBufferMask1] = 0.0;
					delayIndex0++;
					delayIndex1++;
					
					const inputSample = (fractionalDelaySample0 + fractionalDelaySample1 * unisonSign) * expression;
					const sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
					initialFilterInput2 = initialFilterInput1;
					initialFilterInput1 = inputSample;
					data[sampleIndex] += sample;
					
					expression += expressionDelta;
					delayLength0 += delayLengthDelta0;
					delayLength1 += delayLengthDelta1;
					allPassG0 += allPassGDelta0;
					allPassG1 += allPassGDelta1;
					sustainFilterA10 += sustainFilterA1Delta0;
					sustainFilterA11 += sustainFilterA1Delta1;
					sustainFilterA20 += sustainFilterA2Delta0;
					sustainFilterA21 += sustainFilterA2Delta1;
					sustainFilterB00 += sustainFilterB0Delta0;
					sustainFilterB01 += sustainFilterB0Delta1;
					sustainFilterB10 += sustainFilterB1Delta0;
					sustainFilterB11 += sustainFilterB1Delta1;
					sustainFilterB20 += sustainFilterB2Delta0;
					sustainFilterB21 += sustainFilterB2Delta1;
				}
				
				// Avoid persistent denormal or NaN values in the delay buffers and filter history.
				const epsilon = (1.0e-24);
				if (!Number.isFinite(allPassSample0) || Math.abs(allPassSample0) < epsilon) allPassSample0 = 0.0;
				if (!Number.isFinite(allPassSample1) || Math.abs(allPassSample1) < epsilon) allPassSample1 = 0.0;
				if (!Number.isFinite(allPassPrevInput0) || Math.abs(allPassPrevInput0) < epsilon) allPassPrevInput0 = 0.0;
				if (!Number.isFinite(allPassPrevInput1) || Math.abs(allPassPrevInput1) < epsilon) allPassPrevInput1 = 0.0;
				if (!Number.isFinite(sustainFilterSample0) || Math.abs(sustainFilterSample0) < epsilon) sustainFilterSample0 = 0.0;
				if (!Number.isFinite(sustainFilterSample1) || Math.abs(sustainFilterSample1) < epsilon) sustainFilterSample1 = 0.0;
				if (!Number.isFinite(sustainFilterPrevOutput20) || Math.abs(sustainFilterPrevOutput20) < epsilon) sustainFilterPrevOutput20 = 0.0;
				if (!Number.isFinite(sustainFilterPrevOutput21) || Math.abs(sustainFilterPrevOutput21) < epsilon) sustainFilterPrevOutput21 = 0.0;
				if (!Number.isFinite(sustainFilterPrevInput10) || Math.abs(sustainFilterPrevInput10) < epsilon) sustainFilterPrevInput10 = 0.0;
				if (!Number.isFinite(sustainFilterPrevInput11) || Math.abs(sustainFilterPrevInput11) < epsilon) sustainFilterPrevInput11 = 0.0;
				if (!Number.isFinite(sustainFilterPrevInput20) || Math.abs(sustainFilterPrevInput20) < epsilon) sustainFilterPrevInput20 = 0.0;
				if (!Number.isFinite(sustainFilterPrevInput21) || Math.abs(sustainFilterPrevInput21) < epsilon) sustainFilterPrevInput21 = 0.0;
				if (!Number.isFinite(fractionalDelaySample0) || Math.abs(fractionalDelaySample0) < epsilon) fractionalDelaySample0 = 0.0;
				if (!Number.isFinite(fractionalDelaySample1) || Math.abs(fractionalDelaySample1) < epsilon) fractionalDelaySample1 = 0.0;
				pickedString0.allPassSample = allPassSample0;
				pickedString1.allPassSample = allPassSample1;
				pickedString0.allPassPrevInput = allPassPrevInput0;
				pickedString1.allPassPrevInput = allPassPrevInput1;
				pickedString0.sustainFilterSample = sustainFilterSample0;
				pickedString1.sustainFilterSample = sustainFilterSample1;
				pickedString0.sustainFilterPrevOutput2 = sustainFilterPrevOutput20;
				pickedString1.sustainFilterPrevOutput2 = sustainFilterPrevOutput21;
				pickedString0.sustainFilterPrevInput1 = sustainFilterPrevInput10;
				pickedString1.sustainFilterPrevInput1 = sustainFilterPrevInput11;
				pickedString0.sustainFilterPrevInput2 = sustainFilterPrevInput20;
				pickedString1.sustainFilterPrevInput2 = sustainFilterPrevInput21;
				pickedString0.fractionalDelaySample = fractionalDelaySample0;
				pickedString1.fractionalDelaySample = fractionalDelaySample1;
				pickedString0.delayIndex = delayIndex0;
				pickedString1.delayIndex = delayIndex1;
				pickedString0.prevDelayLength = delayLength0;
				pickedString1.prevDelayLength = delayLength1;
				pickedString0.allPassG = allPassG0;
				pickedString1.allPassG = allPassG1;
				pickedString0.sustainFilterA1 = sustainFilterA10;
				pickedString1.sustainFilterA1 = sustainFilterA11;
				pickedString0.sustainFilterA2 = sustainFilterA20;
				pickedString1.sustainFilterA2 = sustainFilterA21;
				pickedString0.sustainFilterB0 = sustainFilterB00;
				pickedString1.sustainFilterB0 = sustainFilterB01;
				pickedString0.sustainFilterB1 = sustainFilterB10;
				pickedString1.sustainFilterB1 = sustainFilterB11;
				pickedString0.sustainFilterB2 = sustainFilterB20;
				pickedString1.sustainFilterB2 = sustainFilterB21;
				
				tone.expression = expression;
				
				synth.sanitizeFilters(filters);
				tone.initialNoteFilterInput1 = initialFilterInput1;
				tone.initialNoteFilterInput2 = initialFilterInput2;
			}
  })
  add("return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {\n\t\t\t\tconst tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;\n\t\t\t\t\n\t\t\t\tlet mixVolume = +instrumentState.mixVolume;\n\t\t\t\tconst mixVolumeDelta = +instrumentState.mixVolumeDelta;\n\t\t\t\t\n\t\t\t\tlet delayInputMult = +instrumentState.delayInputMult;\n\t\t\t\tconst delayInputMultDelta = +instrumentState.delayInputMultDelta;\n\t\t\t\t\n\t\t\t\tlet eqFilterVolume = +instrumentState.eqFilterVolume;\n\t\t\t\tconst eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;\n\t\t\t\t\n\t\t\t\tconst reverbMask = Config.reverbDelayBufferMask >>> 0; //TODO: Dynamic reverb buffer size.\n\t\t\t\tconst reverbDelayLine = instrumentState.reverbDelayLine;\n\t\t\t\tinstrumentState.reverbDelayLineDirty = true;\n\t\t\t\tlet reverbDelayPos = instrumentState.reverbDelayPos & reverbMask;\n\t\t\t\t\n\t\t\t\tlet reverb = +instrumentState.reverbMult;\n\t\t\t\tconst reverbDelta = +instrumentState.reverbMultDelta;\n\t\t\t\t\n\t\t\t\tconst reverbShelfA1 = +instrumentState.reverbShelfA1;\n\t\t\t\tconst reverbShelfB0 = +instrumentState.reverbShelfB0;\n\t\t\t\tconst reverbShelfB1 = +instrumentState.reverbShelfB1;\n\t\t\t\tlet reverbShelfSample0 = +instrumentState.reverbShelfSample0;\n\t\t\t\tlet reverbShelfSample1 = +instrumentState.reverbShelfSample1;\n\t\t\t\tlet reverbShelfSample2 = +instrumentState.reverbShelfSample2;\n\t\t\t\tlet reverbShelfSample3 = +instrumentState.reverbShelfSample3;\n\t\t\t\tlet reverbShelfPrevInput0 = +instrumentState.reverbShelfPrevInput0;\n\t\t\t\tlet reverbShelfPrevInput1 = +instrumentState.reverbShelfPrevInput1;\n\t\t\t\tlet reverbShelfPrevInput2 = +instrumentState.reverbShelfPrevInput2;\n\t\t\t\tlet reverbShelfPrevInput3 = +instrumentState.reverbShelfPrevInput3;\n\t\t\t\t\n\t\t\t\tconst stopIndex = bufferIndex + runLength;\n\t\t\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\t\t\t\t\tlet sample = tempMonoInstrumentSampleBuffer[sampleIndex];\n\t\t\t\t\ttempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;\n\t\t\t\t\t\n\t\t\t\t\tsample *= eqFilterVolume;\n\t\t\t\t\teqFilterVolume += eqFilterVolumeDelta;\n\t\t\t\t\t\n\t\t\t\t\tlet sampleL = sample;\n\t\t\t\t\tlet sampleR = sample;\n\t\t\t\t\t\n\t\t\t\t\t// Reverb, implemented using a feedback delay network with a Hadamard matrix and lowpass filters.\n\t\t\t\t\t// good ratios:    0.555235 + 0.618033 + 0.818 +   1.0 = 2.991268\n\t\t\t\t\t// Delay lengths:  3041     + 3385     + 4481  +  5477 = 16384 = 2^14\n\t\t\t\t\t// Buffer offsets: 3041    -> 6426   -> 10907 -> 16384\n\t\t\t\t\tconst reverbDelayPos1 = (reverbDelayPos +  3041) & reverbMask;\n\t\t\t\t\tconst reverbDelayPos2 = (reverbDelayPos +  6426) & reverbMask;\n\t\t\t\t\tconst reverbDelayPos3 = (reverbDelayPos + 10907) & reverbMask;\n\t\t\t\t\tconst reverbSample0 = (reverbDelayLine[reverbDelayPos]);\n\t\t\t\t\tconst reverbSample1 = reverbDelayLine[reverbDelayPos1];\n\t\t\t\t\tconst reverbSample2 = reverbDelayLine[reverbDelayPos2];\n\t\t\t\t\tconst reverbSample3 = reverbDelayLine[reverbDelayPos3];\n\t\t\t\t\tconst reverbTemp0 = -(reverbSample0 + sampleL) + reverbSample1;\n\t\t\t\t\tconst reverbTemp1 = -(reverbSample0 + sampleR) - reverbSample1;\n\t\t\t\t\tconst reverbTemp2 = -reverbSample2 + reverbSample3;\n\t\t\t\t\tconst reverbTemp3 = -reverbSample2 - reverbSample3;\n\t\t\t\t\tconst reverbShelfInput0 = (reverbTemp0 + reverbTemp2) * reverb;\n\t\t\t\t\tconst reverbShelfInput1 = (reverbTemp1 + reverbTemp3) * reverb;\n\t\t\t\t\tconst reverbShelfInput2 = (reverbTemp0 - reverbTemp2) * reverb;\n\t\t\t\t\tconst reverbShelfInput3 = (reverbTemp1 - reverbTemp3) * reverb;\n\t\t\t\t\treverbShelfSample0 = reverbShelfB0 * reverbShelfInput0 + reverbShelfB1 * reverbShelfPrevInput0 - reverbShelfA1 * reverbShelfSample0;\n\t\t\t\t\treverbShelfSample1 = reverbShelfB0 * reverbShelfInput1 + reverbShelfB1 * reverbShelfPrevInput1 - reverbShelfA1 * reverbShelfSample1;\n\t\t\t\t\treverbShelfSample2 = reverbShelfB0 * reverbShelfInput2 + reverbShelfB1 * reverbShelfPrevInput2 - reverbShelfA1 * reverbShelfSample2;\n\t\t\t\t\treverbShelfSample3 = reverbShelfB0 * reverbShelfInput3 + reverbShelfB1 * reverbShelfPrevInput3 - reverbShelfA1 * reverbShelfSample3;\n\t\t\t\t\treverbShelfPrevInput0 = reverbShelfInput0;\n\t\t\t\t\treverbShelfPrevInput1 = reverbShelfInput1;\n\t\t\t\t\treverbShelfPrevInput2 = reverbShelfInput2;\n\t\t\t\t\treverbShelfPrevInput3 = reverbShelfInput3;\n\t\t\t\t\treverbDelayLine[reverbDelayPos1] = reverbShelfSample0 * delayInputMult;\n\t\t\t\t\treverbDelayLine[reverbDelayPos2] = reverbShelfSample1 * delayInputMult;\n\t\t\t\t\treverbDelayLine[reverbDelayPos3] = reverbShelfSample2 * delayInputMult;\n\t\t\t\t\treverbDelayLine[reverbDelayPos ] = reverbShelfSample3 * delayInputMult;\n\t\t\t\t\treverbDelayPos = (reverbDelayPos + 1) & reverbMask;\n\t\t\t\t\tsampleL += reverbSample1 + reverbSample2 + reverbSample3;\n\t\t\t\t\tsampleR += reverbSample0 + reverbSample2 - reverbSample3;\n\t\t\t\t\treverb += reverbDelta;\n\t\t\t\t\t\n\t\t\t\t\toutputDataL[sampleIndex] += sampleL * mixVolume;\n\t\t\t\t\toutputDataR[sampleIndex] += sampleR * mixVolume;\n\t\t\t\t\tmixVolume += mixVolumeDelta;\n\t\t\t\t\t\n\t\t\t\t\tdelayInputMult += delayInputMultDelta;\n\t\t\t\t}\n\t\t\t\t\n\t\t\t\tinstrumentState.mixVolume = mixVolume;\n\t\t\t\tinstrumentState.eqFilterVolume = eqFilterVolume;\n\t\t\t\t\n\t\t\t\t// Avoid persistent denormal or NaN values in the delay buffers and filter history.\n\t\t\t\tconst epsilon = (1.0e-24);\n\t\t\t\t\n\t\t\t\tinstrumentState.delayInputMult = delayInputMult;\n\t\t\t\t\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos        , reverbMask);\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  3041, reverbMask);\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  6426, reverbMask);\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos + 10907, reverbMask);\n\t\t\t\tinstrumentState.reverbDelayPos = reverbDelayPos;\n\t\t\t\tinstrumentState.reverbMult = reverb;\n\t\t\t\t\n\t\t\t\tif (!Number.isFinite(reverbShelfSample0) || Math.abs(reverbShelfSample0) < epsilon) reverbShelfSample0 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfSample1) || Math.abs(reverbShelfSample1) < epsilon) reverbShelfSample1 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfSample2) || Math.abs(reverbShelfSample2) < epsilon) reverbShelfSample2 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfSample3) || Math.abs(reverbShelfSample3) < epsilon) reverbShelfSample3 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput0) || Math.abs(reverbShelfPrevInput0) < epsilon) reverbShelfPrevInput0 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput1) || Math.abs(reverbShelfPrevInput1) < epsilon) reverbShelfPrevInput1 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput2) || Math.abs(reverbShelfPrevInput2) < epsilon) reverbShelfPrevInput2 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput3) || Math.abs(reverbShelfPrevInput3) < epsilon) reverbShelfPrevInput3 = 0.0;\n\t\t\t\tinstrumentState.reverbShelfSample0 = reverbShelfSample0;\n\t\t\t\tinstrumentState.reverbShelfSample1 = reverbShelfSample1;\n\t\t\t\tinstrumentState.reverbShelfSample2 = reverbShelfSample2;\n\t\t\t\tinstrumentState.reverbShelfSample3 = reverbShelfSample3;\n\t\t\t\tinstrumentState.reverbShelfPrevInput0 = reverbShelfPrevInput0;\n\t\t\t\tinstrumentState.reverbShelfPrevInput1 = reverbShelfPrevInput1;\n\t\t\t\tinstrumentState.reverbShelfPrevInput2 = reverbShelfPrevInput2;\n\t\t\t\tinstrumentState.reverbShelfPrevInput3 = reverbShelfPrevInput3;}", function (Config, Synth) {
return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {
				const tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;
				
				let mixVolume = +instrumentState.mixVolume;
				const mixVolumeDelta = +instrumentState.mixVolumeDelta;
				
				let delayInputMult = +instrumentState.delayInputMult;
				const delayInputMultDelta = +instrumentState.delayInputMultDelta;
				
				let eqFilterVolume = +instrumentState.eqFilterVolume;
				const eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;
				
				const reverbMask = Config.reverbDelayBufferMask >>> 0; //TODO: Dynamic reverb buffer size.
				const reverbDelayLine = instrumentState.reverbDelayLine;
				instrumentState.reverbDelayLineDirty = true;
				let reverbDelayPos = instrumentState.reverbDelayPos & reverbMask;
				
				let reverb = +instrumentState.reverbMult;
				const reverbDelta = +instrumentState.reverbMultDelta;
				
				const reverbShelfA1 = +instrumentState.reverbShelfA1;
				const reverbShelfB0 = +instrumentState.reverbShelfB0;
				const reverbShelfB1 = +instrumentState.reverbShelfB1;
				let reverbShelfSample0 = +instrumentState.reverbShelfSample0;
				let reverbShelfSample1 = +instrumentState.reverbShelfSample1;
				let reverbShelfSample2 = +instrumentState.reverbShelfSample2;
				let reverbShelfSample3 = +instrumentState.reverbShelfSample3;
				let reverbShelfPrevInput0 = +instrumentState.reverbShelfPrevInput0;
				let reverbShelfPrevInput1 = +instrumentState.reverbShelfPrevInput1;
				let reverbShelfPrevInput2 = +instrumentState.reverbShelfPrevInput2;
				let reverbShelfPrevInput3 = +instrumentState.reverbShelfPrevInput3;
				
				const stopIndex = bufferIndex + runLength;
				for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {
					let sample = tempMonoInstrumentSampleBuffer[sampleIndex];
					tempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;
					
					sample *= eqFilterVolume;
					eqFilterVolume += eqFilterVolumeDelta;
					
					let sampleL = sample;
					let sampleR = sample;
					
					// Reverb, implemented using a feedback delay network with a Hadamard matrix and lowpass filters.
					// good ratios:    0.555235 + 0.618033 + 0.818 +   1.0 = 2.991268
					// Delay lengths:  3041     + 3385     + 4481  +  5477 = 16384 = 2^14
					// Buffer offsets: 3041    -> 6426   -> 10907 -> 16384
					const reverbDelayPos1 = (reverbDelayPos +  3041) & reverbMask;
					const reverbDelayPos2 = (reverbDelayPos +  6426) & reverbMask;
					const reverbDelayPos3 = (reverbDelayPos + 10907) & reverbMask;
					const reverbSample0 = (reverbDelayLine[reverbDelayPos]);
					const reverbSample1 = reverbDelayLine[reverbDelayPos1];
					const reverbSample2 = reverbDelayLine[reverbDelayPos2];
					const reverbSample3 = reverbDelayLine[reverbDelayPos3];
					const reverbTemp0 = -(reverbSample0 + sampleL) + reverbSample1;
					const reverbTemp1 = -(reverbSample0 + sampleR) - reverbSample1;
					const reverbTemp2 = -reverbSample2 + reverbSample3;
					const reverbTemp3 = -reverbSample2 - reverbSample3;
					const reverbShelfInput0 = (reverbTemp0 + reverbTemp2) * reverb;
					const reverbShelfInput1 = (reverbTemp1 + reverbTemp3) * reverb;
					const reverbShelfInput2 = (reverbTemp0 - reverbTemp2) * reverb;
					const reverbShelfInput3 = (reverbTemp1 - reverbTemp3) * reverb;
					reverbShelfSample0 = reverbShelfB0 * reverbShelfInput0 + reverbShelfB1 * reverbShelfPrevInput0 - reverbShelfA1 * reverbShelfSample0;
					reverbShelfSample1 = reverbShelfB0 * reverbShelfInput1 + reverbShelfB1 * reverbShelfPrevInput1 - reverbShelfA1 * reverbShelfSample1;
					reverbShelfSample2 = reverbShelfB0 * reverbShelfInput2 + reverbShelfB1 * reverbShelfPrevInput2 - reverbShelfA1 * reverbShelfSample2;
					reverbShelfSample3 = reverbShelfB0 * reverbShelfInput3 + reverbShelfB1 * reverbShelfPrevInput3 - reverbShelfA1 * reverbShelfSample3;
					reverbShelfPrevInput0 = reverbShelfInput0;
					reverbShelfPrevInput1 = reverbShelfInput1;
					reverbShelfPrevInput2 = reverbShelfInput2;
					reverbShelfPrevInput3 = reverbShelfInput3;
					reverbDelayLine[reverbDelayPos1] = reverbShelfSample0 * delayInputMult;
					reverbDelayLine[reverbDelayPos2] = reverbShelfSample1 * delayInputMult;
					reverbDelayLine[reverbDelayPos3] = reverbShelfSample2 * delayInputMult;
					reverbDelayLine[reverbDelayPos ] = reverbShelfSample3 * delayInputMult;
					reverbDelayPos = (reverbDelayPos + 1) & reverbMask;
					sampleL += reverbSample1 + reverbSample2 + reverbSample3;
					sampleR += reverbSample0 + reverbSample2 - reverbSample3;
					reverb += reverbDelta;
					
					outputDataL[sampleIndex] += sampleL * mixVolume;
					outputDataR[sampleIndex] += sampleR * mixVolume;
					mixVolume += mixVolumeDelta;
					
					delayInputMult += delayInputMultDelta;
				}
				
				instrumentState.mixVolume = mixVolume;
				instrumentState.eqFilterVolume = eqFilterVolume;
				
				// Avoid persistent denormal or NaN values in the delay buffers and filter history.
				const epsilon = (1.0e-24);
				
				instrumentState.delayInputMult = delayInputMult;
				
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos        , reverbMask);
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  3041, reverbMask);
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  6426, reverbMask);
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos + 10907, reverbMask);
				instrumentState.reverbDelayPos = reverbDelayPos;
				instrumentState.reverbMult = reverb;
				
				if (!Number.isFinite(reverbShelfSample0) || Math.abs(reverbShelfSample0) < epsilon) reverbShelfSample0 = 0.0;
				if (!Number.isFinite(reverbShelfSample1) || Math.abs(reverbShelfSample1) < epsilon) reverbShelfSample1 = 0.0;
				if (!Number.isFinite(reverbShelfSample2) || Math.abs(reverbShelfSample2) < epsilon) reverbShelfSample2 = 0.0;
				if (!Number.isFinite(reverbShelfSample3) || Math.abs(reverbShelfSample3) < epsilon) reverbShelfSample3 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput0) || Math.abs(reverbShelfPrevInput0) < epsilon) reverbShelfPrevInput0 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput1) || Math.abs(reverbShelfPrevInput1) < epsilon) reverbShelfPrevInput1 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput2) || Math.abs(reverbShelfPrevInput2) < epsilon) reverbShelfPrevInput2 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput3) || Math.abs(reverbShelfPrevInput3) < epsilon) reverbShelfPrevInput3 = 0.0;
				instrumentState.reverbShelfSample0 = reverbShelfSample0;
				instrumentState.reverbShelfSample1 = reverbShelfSample1;
				instrumentState.reverbShelfSample2 = reverbShelfSample2;
				instrumentState.reverbShelfSample3 = reverbShelfSample3;
				instrumentState.reverbShelfPrevInput0 = reverbShelfPrevInput0;
				instrumentState.reverbShelfPrevInput1 = reverbShelfPrevInput1;
				instrumentState.reverbShelfPrevInput2 = reverbShelfPrevInput2;
				instrumentState.reverbShelfPrevInput3 = reverbShelfPrevInput3;}
  })
  add("return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {\n\t\t\t\tconst tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;\n\t\t\t\t\n\t\t\t\tlet mixVolume = +instrumentState.mixVolume;\n\t\t\t\tconst mixVolumeDelta = +instrumentState.mixVolumeDelta;\n\t\t\t\t\n\t\t\t\tlet delayInputMult = +instrumentState.delayInputMult;\n\t\t\t\tconst delayInputMultDelta = +instrumentState.delayInputMultDelta;\n\t\t\t\t\n\t\t\t\tlet filters = instrumentState.eqFilters;\n\t\t\t\tconst filterCount = instrumentState.eqFilterCount|0;\n\t\t\t\tlet initialFilterInput1 = +instrumentState.initialEqFilterInput1;\n\t\t\t\tlet initialFilterInput2 = +instrumentState.initialEqFilterInput2;\n\t\t\t\tconst applyFilters = Synth.applyFilters;\n\t\t\t\t\n\t\t\t\tlet eqFilterVolume = +instrumentState.eqFilterVolume;\n\t\t\t\tconst eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;\n\t\t\t\t\n\t\t\t\tconst reverbMask = Config.reverbDelayBufferMask >>> 0; //TODO: Dynamic reverb buffer size.\n\t\t\t\tconst reverbDelayLine = instrumentState.reverbDelayLine;\n\t\t\t\tinstrumentState.reverbDelayLineDirty = true;\n\t\t\t\tlet reverbDelayPos = instrumentState.reverbDelayPos & reverbMask;\n\t\t\t\t\n\t\t\t\tlet reverb = +instrumentState.reverbMult;\n\t\t\t\tconst reverbDelta = +instrumentState.reverbMultDelta;\n\t\t\t\t\n\t\t\t\tconst reverbShelfA1 = +instrumentState.reverbShelfA1;\n\t\t\t\tconst reverbShelfB0 = +instrumentState.reverbShelfB0;\n\t\t\t\tconst reverbShelfB1 = +instrumentState.reverbShelfB1;\n\t\t\t\tlet reverbShelfSample0 = +instrumentState.reverbShelfSample0;\n\t\t\t\tlet reverbShelfSample1 = +instrumentState.reverbShelfSample1;\n\t\t\t\tlet reverbShelfSample2 = +instrumentState.reverbShelfSample2;\n\t\t\t\tlet reverbShelfSample3 = +instrumentState.reverbShelfSample3;\n\t\t\t\tlet reverbShelfPrevInput0 = +instrumentState.reverbShelfPrevInput0;\n\t\t\t\tlet reverbShelfPrevInput1 = +instrumentState.reverbShelfPrevInput1;\n\t\t\t\tlet reverbShelfPrevInput2 = +instrumentState.reverbShelfPrevInput2;\n\t\t\t\tlet reverbShelfPrevInput3 = +instrumentState.reverbShelfPrevInput3;\n\t\t\t\t\n\t\t\t\tconst stopIndex = bufferIndex + runLength;\n\t\t\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\t\t\t\t\tlet sample = tempMonoInstrumentSampleBuffer[sampleIndex];\n\t\t\t\t\ttempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;\n\t\t\t\t\t\n\t\t\t\t\tconst inputSample = sample;\n\t\t\t\t\tsample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\t\t\n\t\t\t\t\tsample *= eqFilterVolume;\n\t\t\t\t\teqFilterVolume += eqFilterVolumeDelta;\n\t\t\t\t\t\n\t\t\t\t\tlet sampleL = sample;\n\t\t\t\t\tlet sampleR = sample;\n\t\t\t\t\t\n\t\t\t\t\t// Reverb, implemented using a feedback delay network with a Hadamard matrix and lowpass filters.\n\t\t\t\t\t// good ratios:    0.555235 + 0.618033 + 0.818 +   1.0 = 2.991268\n\t\t\t\t\t// Delay lengths:  3041     + 3385     + 4481  +  5477 = 16384 = 2^14\n\t\t\t\t\t// Buffer offsets: 3041    -> 6426   -> 10907 -> 16384\n\t\t\t\t\tconst reverbDelayPos1 = (reverbDelayPos +  3041) & reverbMask;\n\t\t\t\t\tconst reverbDelayPos2 = (reverbDelayPos +  6426) & reverbMask;\n\t\t\t\t\tconst reverbDelayPos3 = (reverbDelayPos + 10907) & reverbMask;\n\t\t\t\t\tconst reverbSample0 = (reverbDelayLine[reverbDelayPos]);\n\t\t\t\t\tconst reverbSample1 = reverbDelayLine[reverbDelayPos1];\n\t\t\t\t\tconst reverbSample2 = reverbDelayLine[reverbDelayPos2];\n\t\t\t\t\tconst reverbSample3 = reverbDelayLine[reverbDelayPos3];\n\t\t\t\t\tconst reverbTemp0 = -(reverbSample0 + sampleL) + reverbSample1;\n\t\t\t\t\tconst reverbTemp1 = -(reverbSample0 + sampleR) - reverbSample1;\n\t\t\t\t\tconst reverbTemp2 = -reverbSample2 + reverbSample3;\n\t\t\t\t\tconst reverbTemp3 = -reverbSample2 - reverbSample3;\n\t\t\t\t\tconst reverbShelfInput0 = (reverbTemp0 + reverbTemp2) * reverb;\n\t\t\t\t\tconst reverbShelfInput1 = (reverbTemp1 + reverbTemp3) * reverb;\n\t\t\t\t\tconst reverbShelfInput2 = (reverbTemp0 - reverbTemp2) * reverb;\n\t\t\t\t\tconst reverbShelfInput3 = (reverbTemp1 - reverbTemp3) * reverb;\n\t\t\t\t\treverbShelfSample0 = reverbShelfB0 * reverbShelfInput0 + reverbShelfB1 * reverbShelfPrevInput0 - reverbShelfA1 * reverbShelfSample0;\n\t\t\t\t\treverbShelfSample1 = reverbShelfB0 * reverbShelfInput1 + reverbShelfB1 * reverbShelfPrevInput1 - reverbShelfA1 * reverbShelfSample1;\n\t\t\t\t\treverbShelfSample2 = reverbShelfB0 * reverbShelfInput2 + reverbShelfB1 * reverbShelfPrevInput2 - reverbShelfA1 * reverbShelfSample2;\n\t\t\t\t\treverbShelfSample3 = reverbShelfB0 * reverbShelfInput3 + reverbShelfB1 * reverbShelfPrevInput3 - reverbShelfA1 * reverbShelfSample3;\n\t\t\t\t\treverbShelfPrevInput0 = reverbShelfInput0;\n\t\t\t\t\treverbShelfPrevInput1 = reverbShelfInput1;\n\t\t\t\t\treverbShelfPrevInput2 = reverbShelfInput2;\n\t\t\t\t\treverbShelfPrevInput3 = reverbShelfInput3;\n\t\t\t\t\treverbDelayLine[reverbDelayPos1] = reverbShelfSample0 * delayInputMult;\n\t\t\t\t\treverbDelayLine[reverbDelayPos2] = reverbShelfSample1 * delayInputMult;\n\t\t\t\t\treverbDelayLine[reverbDelayPos3] = reverbShelfSample2 * delayInputMult;\n\t\t\t\t\treverbDelayLine[reverbDelayPos ] = reverbShelfSample3 * delayInputMult;\n\t\t\t\t\treverbDelayPos = (reverbDelayPos + 1) & reverbMask;\n\t\t\t\t\tsampleL += reverbSample1 + reverbSample2 + reverbSample3;\n\t\t\t\t\tsampleR += reverbSample0 + reverbSample2 - reverbSample3;\n\t\t\t\t\treverb += reverbDelta;\n\t\t\t\t\t\n\t\t\t\t\toutputDataL[sampleIndex] += sampleL * mixVolume;\n\t\t\t\t\toutputDataR[sampleIndex] += sampleR * mixVolume;\n\t\t\t\t\tmixVolume += mixVolumeDelta;\n\t\t\t\t\t\n\t\t\t\t\tdelayInputMult += delayInputMultDelta;\n\t\t\t\t}\n\t\t\t\t\n\t\t\t\tinstrumentState.mixVolume = mixVolume;\n\t\t\t\tinstrumentState.eqFilterVolume = eqFilterVolume;\n\t\t\t\t\n\t\t\t\t// Avoid persistent denormal or NaN values in the delay buffers and filter history.\n\t\t\t\tconst epsilon = (1.0e-24);\n\t\t\t\t\n\t\t\t\tinstrumentState.delayInputMult = delayInputMult;\n\t\t\t\t\t\n\t\t\t\tsynth.sanitizeFilters(filters);\n\t\t\t\t// The filter input here is downstream from another filter so we\n\t\t\t\t// better make sure it's safe too.\n\t\t\t\tif (!(initialFilterInput1 < 100) || !(initialFilterInput2 < 100)) {\n\t\t\t\t\tinitialFilterInput1 = 0.0;\n\t\t\t\t\tinitialFilterInput2 = 0.0;\n\t\t\t\t}\n\t\t\t\tif (Math.abs(initialFilterInput1) < epsilon) initialFilterInput1 = 0.0;\n\t\t\t\tif (Math.abs(initialFilterInput2) < epsilon) initialFilterInput2 = 0.0;\n\t\t\t\tinstrumentState.initialEqFilterInput1 = initialFilterInput1;\n\t\t\t\tinstrumentState.initialEqFilterInput2 = initialFilterInput2;\n\t\t\t\t\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos        , reverbMask);\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  3041, reverbMask);\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  6426, reverbMask);\n\t\t\t\tSynth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos + 10907, reverbMask);\n\t\t\t\tinstrumentState.reverbDelayPos = reverbDelayPos;\n\t\t\t\tinstrumentState.reverbMult = reverb;\n\t\t\t\t\n\t\t\t\tif (!Number.isFinite(reverbShelfSample0) || Math.abs(reverbShelfSample0) < epsilon) reverbShelfSample0 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfSample1) || Math.abs(reverbShelfSample1) < epsilon) reverbShelfSample1 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfSample2) || Math.abs(reverbShelfSample2) < epsilon) reverbShelfSample2 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfSample3) || Math.abs(reverbShelfSample3) < epsilon) reverbShelfSample3 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput0) || Math.abs(reverbShelfPrevInput0) < epsilon) reverbShelfPrevInput0 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput1) || Math.abs(reverbShelfPrevInput1) < epsilon) reverbShelfPrevInput1 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput2) || Math.abs(reverbShelfPrevInput2) < epsilon) reverbShelfPrevInput2 = 0.0;\n\t\t\t\tif (!Number.isFinite(reverbShelfPrevInput3) || Math.abs(reverbShelfPrevInput3) < epsilon) reverbShelfPrevInput3 = 0.0;\n\t\t\t\tinstrumentState.reverbShelfSample0 = reverbShelfSample0;\n\t\t\t\tinstrumentState.reverbShelfSample1 = reverbShelfSample1;\n\t\t\t\tinstrumentState.reverbShelfSample2 = reverbShelfSample2;\n\t\t\t\tinstrumentState.reverbShelfSample3 = reverbShelfSample3;\n\t\t\t\tinstrumentState.reverbShelfPrevInput0 = reverbShelfPrevInput0;\n\t\t\t\tinstrumentState.reverbShelfPrevInput1 = reverbShelfPrevInput1;\n\t\t\t\tinstrumentState.reverbShelfPrevInput2 = reverbShelfPrevInput2;\n\t\t\t\tinstrumentState.reverbShelfPrevInput3 = reverbShelfPrevInput3;}", function (Config, Synth) {
return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {
				const tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;
				
				let mixVolume = +instrumentState.mixVolume;
				const mixVolumeDelta = +instrumentState.mixVolumeDelta;
				
				let delayInputMult = +instrumentState.delayInputMult;
				const delayInputMultDelta = +instrumentState.delayInputMultDelta;
				
				let filters = instrumentState.eqFilters;
				const filterCount = instrumentState.eqFilterCount|0;
				let initialFilterInput1 = +instrumentState.initialEqFilterInput1;
				let initialFilterInput2 = +instrumentState.initialEqFilterInput2;
				const applyFilters = Synth.applyFilters;
				
				let eqFilterVolume = +instrumentState.eqFilterVolume;
				const eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;
				
				const reverbMask = Config.reverbDelayBufferMask >>> 0; //TODO: Dynamic reverb buffer size.
				const reverbDelayLine = instrumentState.reverbDelayLine;
				instrumentState.reverbDelayLineDirty = true;
				let reverbDelayPos = instrumentState.reverbDelayPos & reverbMask;
				
				let reverb = +instrumentState.reverbMult;
				const reverbDelta = +instrumentState.reverbMultDelta;
				
				const reverbShelfA1 = +instrumentState.reverbShelfA1;
				const reverbShelfB0 = +instrumentState.reverbShelfB0;
				const reverbShelfB1 = +instrumentState.reverbShelfB1;
				let reverbShelfSample0 = +instrumentState.reverbShelfSample0;
				let reverbShelfSample1 = +instrumentState.reverbShelfSample1;
				let reverbShelfSample2 = +instrumentState.reverbShelfSample2;
				let reverbShelfSample3 = +instrumentState.reverbShelfSample3;
				let reverbShelfPrevInput0 = +instrumentState.reverbShelfPrevInput0;
				let reverbShelfPrevInput1 = +instrumentState.reverbShelfPrevInput1;
				let reverbShelfPrevInput2 = +instrumentState.reverbShelfPrevInput2;
				let reverbShelfPrevInput3 = +instrumentState.reverbShelfPrevInput3;
				
				const stopIndex = bufferIndex + runLength;
				for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {
					let sample = tempMonoInstrumentSampleBuffer[sampleIndex];
					tempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;
					
					const inputSample = sample;
					sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
					initialFilterInput2 = initialFilterInput1;
					initialFilterInput1 = inputSample;
					
					sample *= eqFilterVolume;
					eqFilterVolume += eqFilterVolumeDelta;
					
					let sampleL = sample;
					let sampleR = sample;
					
					// Reverb, implemented using a feedback delay network with a Hadamard matrix and lowpass filters.
					// good ratios:    0.555235 + 0.618033 + 0.818 +   1.0 = 2.991268
					// Delay lengths:  3041     + 3385     + 4481  +  5477 = 16384 = 2^14
					// Buffer offsets: 3041    -> 6426   -> 10907 -> 16384
					const reverbDelayPos1 = (reverbDelayPos +  3041) & reverbMask;
					const reverbDelayPos2 = (reverbDelayPos +  6426) & reverbMask;
					const reverbDelayPos3 = (reverbDelayPos + 10907) & reverbMask;
					const reverbSample0 = (reverbDelayLine[reverbDelayPos]);
					const reverbSample1 = reverbDelayLine[reverbDelayPos1];
					const reverbSample2 = reverbDelayLine[reverbDelayPos2];
					const reverbSample3 = reverbDelayLine[reverbDelayPos3];
					const reverbTemp0 = -(reverbSample0 + sampleL) + reverbSample1;
					const reverbTemp1 = -(reverbSample0 + sampleR) - reverbSample1;
					const reverbTemp2 = -reverbSample2 + reverbSample3;
					const reverbTemp3 = -reverbSample2 - reverbSample3;
					const reverbShelfInput0 = (reverbTemp0 + reverbTemp2) * reverb;
					const reverbShelfInput1 = (reverbTemp1 + reverbTemp3) * reverb;
					const reverbShelfInput2 = (reverbTemp0 - reverbTemp2) * reverb;
					const reverbShelfInput3 = (reverbTemp1 - reverbTemp3) * reverb;
					reverbShelfSample0 = reverbShelfB0 * reverbShelfInput0 + reverbShelfB1 * reverbShelfPrevInput0 - reverbShelfA1 * reverbShelfSample0;
					reverbShelfSample1 = reverbShelfB0 * reverbShelfInput1 + reverbShelfB1 * reverbShelfPrevInput1 - reverbShelfA1 * reverbShelfSample1;
					reverbShelfSample2 = reverbShelfB0 * reverbShelfInput2 + reverbShelfB1 * reverbShelfPrevInput2 - reverbShelfA1 * reverbShelfSample2;
					reverbShelfSample3 = reverbShelfB0 * reverbShelfInput3 + reverbShelfB1 * reverbShelfPrevInput3 - reverbShelfA1 * reverbShelfSample3;
					reverbShelfPrevInput0 = reverbShelfInput0;
					reverbShelfPrevInput1 = reverbShelfInput1;
					reverbShelfPrevInput2 = reverbShelfInput2;
					reverbShelfPrevInput3 = reverbShelfInput3;
					reverbDelayLine[reverbDelayPos1] = reverbShelfSample0 * delayInputMult;
					reverbDelayLine[reverbDelayPos2] = reverbShelfSample1 * delayInputMult;
					reverbDelayLine[reverbDelayPos3] = reverbShelfSample2 * delayInputMult;
					reverbDelayLine[reverbDelayPos ] = reverbShelfSample3 * delayInputMult;
					reverbDelayPos = (reverbDelayPos + 1) & reverbMask;
					sampleL += reverbSample1 + reverbSample2 + reverbSample3;
					sampleR += reverbSample0 + reverbSample2 - reverbSample3;
					reverb += reverbDelta;
					
					outputDataL[sampleIndex] += sampleL * mixVolume;
					outputDataR[sampleIndex] += sampleR * mixVolume;
					mixVolume += mixVolumeDelta;
					
					delayInputMult += delayInputMultDelta;
				}
				
				instrumentState.mixVolume = mixVolume;
				instrumentState.eqFilterVolume = eqFilterVolume;
				
				// Avoid persistent denormal or NaN values in the delay buffers and filter history.
				const epsilon = (1.0e-24);
				
				instrumentState.delayInputMult = delayInputMult;
					
				synth.sanitizeFilters(filters);
				// The filter input here is downstream from another filter so we
				// better make sure it's safe too.
				if (!(initialFilterInput1 < 100) || !(initialFilterInput2 < 100)) {
					initialFilterInput1 = 0.0;
					initialFilterInput2 = 0.0;
				}
				if (Math.abs(initialFilterInput1) < epsilon) initialFilterInput1 = 0.0;
				if (Math.abs(initialFilterInput2) < epsilon) initialFilterInput2 = 0.0;
				instrumentState.initialEqFilterInput1 = initialFilterInput1;
				instrumentState.initialEqFilterInput2 = initialFilterInput2;
				
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos        , reverbMask);
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  3041, reverbMask);
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos +  6426, reverbMask);
				Synth.sanitizeDelayLine(reverbDelayLine, reverbDelayPos + 10907, reverbMask);
				instrumentState.reverbDelayPos = reverbDelayPos;
				instrumentState.reverbMult = reverb;
				
				if (!Number.isFinite(reverbShelfSample0) || Math.abs(reverbShelfSample0) < epsilon) reverbShelfSample0 = 0.0;
				if (!Number.isFinite(reverbShelfSample1) || Math.abs(reverbShelfSample1) < epsilon) reverbShelfSample1 = 0.0;
				if (!Number.isFinite(reverbShelfSample2) || Math.abs(reverbShelfSample2) < epsilon) reverbShelfSample2 = 0.0;
				if (!Number.isFinite(reverbShelfSample3) || Math.abs(reverbShelfSample3) < epsilon) reverbShelfSample3 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput0) || Math.abs(reverbShelfPrevInput0) < epsilon) reverbShelfPrevInput0 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput1) || Math.abs(reverbShelfPrevInput1) < epsilon) reverbShelfPrevInput1 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput2) || Math.abs(reverbShelfPrevInput2) < epsilon) reverbShelfPrevInput2 = 0.0;
				if (!Number.isFinite(reverbShelfPrevInput3) || Math.abs(reverbShelfPrevInput3) < epsilon) reverbShelfPrevInput3 = 0.0;
				instrumentState.reverbShelfSample0 = reverbShelfSample0;
				instrumentState.reverbShelfSample1 = reverbShelfSample1;
				instrumentState.reverbShelfSample2 = reverbShelfSample2;
				instrumentState.reverbShelfSample3 = reverbShelfSample3;
				instrumentState.reverbShelfPrevInput0 = reverbShelfPrevInput0;
				instrumentState.reverbShelfPrevInput1 = reverbShelfPrevInput1;
				instrumentState.reverbShelfPrevInput2 = reverbShelfPrevInput2;
				instrumentState.reverbShelfPrevInput3 = reverbShelfPrevInput3;}
  })
  add("return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {\n\t\t\t\tconst tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;\n\t\t\t\t\n\t\t\t\tlet mixVolume = +instrumentState.mixVolume;\n\t\t\t\tconst mixVolumeDelta = +instrumentState.mixVolumeDelta;\n\t\t\t\t\n\t\t\t\tlet eqFilterVolume = +instrumentState.eqFilterVolume;\n\t\t\t\tconst eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;\n\t\t\t\t\n\t\t\t\tconst stopIndex = bufferIndex + runLength;\n\t\t\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\t\t\t\t\tlet sample = tempMonoInstrumentSampleBuffer[sampleIndex];\n\t\t\t\t\ttempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;\n\t\t\t\t\t\n\t\t\t\t\tsample *= eqFilterVolume;\n\t\t\t\t\teqFilterVolume += eqFilterVolumeDelta;\n\t\t\t\t\t\n\t\t\t\t\tlet sampleL = sample;\n\t\t\t\t\tlet sampleR = sample;\n\t\t\t\t\t\n\t\t\t\t\toutputDataL[sampleIndex] += sampleL * mixVolume;\n\t\t\t\t\toutputDataR[sampleIndex] += sampleR * mixVolume;\n\t\t\t\t\tmixVolume += mixVolumeDelta;\n\t\t\t\t}\n\t\t\t\t\n\t\t\t\tinstrumentState.mixVolume = mixVolume;\n\t\t\t\tinstrumentState.eqFilterVolume = eqFilterVolume;\n\t\t\t\t\n\t\t\t\t// Avoid persistent denormal or NaN values in the delay buffers and filter history.\n\t\t\t\tconst epsilon = (1.0e-24);}", function (Config, Synth) {
return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {
				const tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;
				
				let mixVolume = +instrumentState.mixVolume;
				const mixVolumeDelta = +instrumentState.mixVolumeDelta;
				
				let eqFilterVolume = +instrumentState.eqFilterVolume;
				const eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;
				
				const stopIndex = bufferIndex + runLength;
				for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {
					let sample = tempMonoInstrumentSampleBuffer[sampleIndex];
					tempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;
					
					sample *= eqFilterVolume;
					eqFilterVolume += eqFilterVolumeDelta;
					
					let sampleL = sample;
					let sampleR = sample;
					
					outputDataL[sampleIndex] += sampleL * mixVolume;
					outputDataR[sampleIndex] += sampleR * mixVolume;
					mixVolume += mixVolumeDelta;
				}
				
				instrumentState.mixVolume = mixVolume;
				instrumentState.eqFilterVolume = eqFilterVolume;
				
				// Avoid persistent denormal or NaN values in the delay buffers and filter history.
				const epsilon = (1.0e-24);}
  })
  add("return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {\n\t\t\t\tconst tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;\n\t\t\t\t\n\t\t\t\tlet mixVolume = +instrumentState.mixVolume;\n\t\t\t\tconst mixVolumeDelta = +instrumentState.mixVolumeDelta;\n\t\t\t\t\n\t\t\t\tlet filters = instrumentState.eqFilters;\n\t\t\t\tconst filterCount = instrumentState.eqFilterCount|0;\n\t\t\t\tlet initialFilterInput1 = +instrumentState.initialEqFilterInput1;\n\t\t\t\tlet initialFilterInput2 = +instrumentState.initialEqFilterInput2;\n\t\t\t\tconst applyFilters = Synth.applyFilters;\n\t\t\t\t\n\t\t\t\tlet eqFilterVolume = +instrumentState.eqFilterVolume;\n\t\t\t\tconst eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;\n\t\t\t\t\n\t\t\t\tconst stopIndex = bufferIndex + runLength;\n\t\t\t\tfor (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {\n\t\t\t\t\tlet sample = tempMonoInstrumentSampleBuffer[sampleIndex];\n\t\t\t\t\ttempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;\n\t\t\t\t\t\n\t\t\t\t\tconst inputSample = sample;\n\t\t\t\t\tsample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);\n\t\t\t\t\tinitialFilterInput2 = initialFilterInput1;\n\t\t\t\t\tinitialFilterInput1 = inputSample;\n\t\t\t\t\t\n\t\t\t\t\tsample *= eqFilterVolume;\n\t\t\t\t\teqFilterVolume += eqFilterVolumeDelta;\n\t\t\t\t\t\n\t\t\t\t\tlet sampleL = sample;\n\t\t\t\t\tlet sampleR = sample;\n\t\t\t\t\t\n\t\t\t\t\toutputDataL[sampleIndex] += sampleL * mixVolume;\n\t\t\t\t\toutputDataR[sampleIndex] += sampleR * mixVolume;\n\t\t\t\t\tmixVolume += mixVolumeDelta;\n\t\t\t\t}\n\t\t\t\t\n\t\t\t\tinstrumentState.mixVolume = mixVolume;\n\t\t\t\tinstrumentState.eqFilterVolume = eqFilterVolume;\n\t\t\t\t\n\t\t\t\t// Avoid persistent denormal or NaN values in the delay buffers and filter history.\n\t\t\t\tconst epsilon = (1.0e-24);\n\t\t\t\t\t\n\t\t\t\tsynth.sanitizeFilters(filters);\n\t\t\t\t// The filter input here is downstream from another filter so we\n\t\t\t\t// better make sure it's safe too.\n\t\t\t\tif (!(initialFilterInput1 < 100) || !(initialFilterInput2 < 100)) {\n\t\t\t\t\tinitialFilterInput1 = 0.0;\n\t\t\t\t\tinitialFilterInput2 = 0.0;\n\t\t\t\t}\n\t\t\t\tif (Math.abs(initialFilterInput1) < epsilon) initialFilterInput1 = 0.0;\n\t\t\t\tif (Math.abs(initialFilterInput2) < epsilon) initialFilterInput2 = 0.0;\n\t\t\t\tinstrumentState.initialEqFilterInput1 = initialFilterInput1;\n\t\t\t\tinstrumentState.initialEqFilterInput2 = initialFilterInput2;}", function (Config, Synth) {
return (synth, outputDataL, outputDataR, bufferIndex, runLength, instrumentState) => {
				const tempMonoInstrumentSampleBuffer = synth.tempMonoInstrumentSampleBuffer;
				
				let mixVolume = +instrumentState.mixVolume;
				const mixVolumeDelta = +instrumentState.mixVolumeDelta;
				
				let filters = instrumentState.eqFilters;
				const filterCount = instrumentState.eqFilterCount|0;
				let initialFilterInput1 = +instrumentState.initialEqFilterInput1;
				let initialFilterInput2 = +instrumentState.initialEqFilterInput2;
				const applyFilters = Synth.applyFilters;
				
				let eqFilterVolume = +instrumentState.eqFilterVolume;
				const eqFilterVolumeDelta = +instrumentState.eqFilterVolumeDelta;
				
				const stopIndex = bufferIndex + runLength;
				for (let sampleIndex = bufferIndex; sampleIndex < stopIndex; sampleIndex++) {
					let sample = tempMonoInstrumentSampleBuffer[sampleIndex];
					tempMonoInstrumentSampleBuffer[sampleIndex] = 0.0;
					
					const inputSample = sample;
					sample = applyFilters(inputSample, initialFilterInput1, initialFilterInput2, filterCount, filters);
					initialFilterInput2 = initialFilterInput1;
					initialFilterInput1 = inputSample;
					
					sample *= eqFilterVolume;
					eqFilterVolume += eqFilterVolumeDelta;
					
					let sampleL = sample;
					let sampleR = sample;
					
					outputDataL[sampleIndex] += sampleL * mixVolume;
					outputDataR[sampleIndex] += sampleR * mixVolume;
					mixVolume += mixVolumeDelta;
				}
				
				instrumentState.mixVolume = mixVolume;
				instrumentState.eqFilterVolume = eqFilterVolume;
				
				// Avoid persistent denormal or NaN values in the delay buffers and filter history.
				const epsilon = (1.0e-24);
					
				synth.sanitizeFilters(filters);
				// The filter input here is downstream from another filter so we
				// better make sure it's safe too.
				if (!(initialFilterInput1 < 100) || !(initialFilterInput2 < 100)) {
					initialFilterInput1 = 0.0;
					initialFilterInput2 = 0.0;
				}
				if (Math.abs(initialFilterInput1) < epsilon) initialFilterInput1 = 0.0;
				if (Math.abs(initialFilterInput2) < epsilon) initialFilterInput2 = 0.0;
				instrumentState.initialEqFilterInput1 = initialFilterInput1;
				instrumentState.initialEqFilterInput2 = initialFilterInput2;}
  })
  const Real = window.Function
  const Lookup = function (...args) { return made.get(args[args.length - 1]) ?? Real.apply(this, args) }
  Lookup.prototype = Real.prototype
  window.Function = Lookup
})()
