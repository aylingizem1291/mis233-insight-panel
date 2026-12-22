import { PanelPlugin } from '@grafana/data';
import { InsightPanel, Options } from './InsightPanel';

export const plugin = new PanelPlugin<Options>(InsightPanel).setPanelOptions((b) => {
  b.addTextInput({ path: 'studentName', name: 'Student name', defaultValue: 'YOUR NAME' })
    .addColorPicker({ path: 'color', name: 'Series color', defaultValue: '#2f7ed8' })
    .addRadio({
      path: 'mode',
      name: 'Chart mode',
      defaultValue: 'line',
      settings: { options: [{ value: 'line', label: 'Line' }, { value: 'bars', label: 'Bars' }] },
    })
    .addSliderInput({ path: 'sensitivity', name: 'Anomaly threshold (std. dev.)', defaultValue: 2, settings: { min: 1, max: 4, step: 0.5 } })
    .addSliderInput({ path: 'steps', name: 'Forecast points', defaultValue: 10, settings: { min: 0, max: 50, step: 1 } });
});
